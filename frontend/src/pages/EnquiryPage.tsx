import { Check, Copy, Mail, MapPin, MessageCircle, Package, Paperclip, Phone, Ruler } from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductPicker } from '../components/ProductPicker';
import { CONTACT_INFO } from '../data/catalog';
import { enquiryList, useEnquiryList } from '../lib/enquiryList';
import { draftMessage, gmailLink, mailLink, plain, whatsappLink, type Channel, type EnquiryFields } from '../lib/enquiryMessage';
import { getProduct } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';

type Need = 'catalogue' | 'custom';
type Errors = Partial<Record<keyof EnquiryFields, string>>;

const EMPTY: EnquiryFields = { name: '', company: '', email: '', phone: '', message: '', partDescription: '', partSize: '', partMaterial: '', partQuantity: '' };
const MATERIALS = ['Nitrile (NBR)', 'Viton® (FKM)', 'HNBR', 'EPDM', 'Silicone', 'PTFE (Teflon®)', 'Polyurethane (PU)', 'Natural rubber', 'Canvas and rubber'];
const NEEDS = [
  { id: 'catalogue' as const, icon: Package, title: 'Products from the catalogue', text: 'Pick from our 22 product lines' },
  { id: 'custom' as const, icon: Ruler, title: 'A new custom-made part', text: 'Not in the catalogue, made for you' },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[0-9\s.-]{6,20}$/;

function validate(f: EnquiryFields, need: Need, hasProducts: boolean): Errors {
  const e: Errors = {};
  if (need === 'custom' && !f.partDescription.trim()) e.partDescription = 'Describe the part you need.';
  if (need === 'catalogue' && !hasProducts && !f.message.trim() && !f.partDescription.trim()) e.message = 'Choose a product above, or write your enquiry here.';
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.company.trim()) e.company = 'Enter your company name.';
  if (!emailPattern.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.';
  if (f.phone.trim() && !phonePattern.test(f.phone.trim())) e.phone = 'Enter a phone number with digits only, e.g. +91 98765 43210.';
  return e;
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`step-${number}`} className="p-5 sm:p-8 border-b border-line last:border-b-0">
      <h2 id={`step-${number}`} className="flex items-center gap-3 type-sub text-xl sm:text-[1.375rem]">
        <span className="w-8 h-8 shrink-0 rounded-full bg-forest text-white text-base inline-flex items-center justify-center" aria-hidden="true">{number}</span>
        {title}
      </h2>
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}

export function EnquiryPage() {
  useDocumentTitle('Send an enquiry');
  const [params] = useSearchParams();
  const preset = params.get('product');
  const items = useEnquiryList();
  const [need, setNeed] = useState<Need>(params.get('need') === 'custom' ? 'custom' : 'catalogue');
  const [fields, setFields] = useState<EnquiryFields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [hasPhotos, setHasPhotos] = useState(false);
  // Set once the form has been handed over to WhatsApp or an email app.
  const [sentVia, setSentVia] = useState<Channel | null>(null);
  const [copied, setCopied] = useState(false);
  const messageFor = (channel: Channel) => draftMessage(fields, items, hasPhotos, channel);

  // Links such as /enquiry?product=or-nbr-90 put that product on the list.
  useEffect(() => {
    if (preset && getProduct(preset)) enquiryList.add(preset);
  }, [preset]);

  const set = (key: keyof EnquiryFields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(fields, need, items.length > 0);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    // Each send button carries its channel; pressing Enter uses the first one.
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = button?.value === 'email' ? 'email' : 'whatsapp';
    const message = messageFor(channel);
    if (channel === 'whatsapp') {
      const tab = window.open(whatsappLink(message), '_blank');
      if (tab) tab.opener = null;
    } else {
      window.location.href = mailLink(message, fields.company);
    }
    // If nothing opened, the next screen has links to try again.
    setCopied(false);
    setSentVia(channel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const switchTo = (channel: Channel) => {
    setCopied(false);
    setSentVia(channel);
  };

  const startAgain = () => {
    enquiryList.clear();
    setHasPhotos(false);
    setFields((f) => ({ ...EMPTY, name: f.name, company: f.company, email: f.email, phone: f.phone }));
    setSentVia(null);
  };

  const field = (key: keyof EnquiryFields, label: string, input: ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`f-${key}`} className="text-[15px] font-medium text-ink">{label}</label>
      {input}
      {errors[key] && <p id={`e-${key}`} className="fade-in text-[14px] text-red">{errors[key]}</p>}
    </div>
  );
  const bind = (key: keyof EnquiryFields) => ({
    id: `f-${key}`,
    className: 'field',
    value: fields[key],
    onChange: set(key),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `e-${key}` : undefined,
  });

  const textLink = 'underline underline-offset-4 hover:text-ink';

  return (
    <div className="container-site py-8 lg:py-12">
      <h1 className="type-heading section-title">Send an enquiry</h1>
      <p className="mt-2 section-lead max-w-[40em]">Tell us what you need, then send it to us on WhatsApp or by email.</p>

      <div className="mt-7 lg:mt-9 grid lg:grid-cols-[minmax(0,1fr)_22rem] 2xl:grid-cols-[minmax(0,1fr)_28rem] gap-6 lg:gap-8 items-start">
        {sentVia ? (
          <div className="fade-in rounded-xl border border-line bg-white p-5 sm:p-8 flex flex-col items-start gap-5" role="status">
            <h2 className="type-heading text-2xl">Press send in {sentVia === 'email' ? 'your email' : 'WhatsApp'} to finish</h2>
            <p className="text-ink-soft max-w-xl">
              {sentVia === 'email'
                ? `Your enquiry is written out in an email to ${CONTACT_INFO.email}. If no email app opened, use Gmail or copy the message.`
                : `Your enquiry is written out in a WhatsApp chat with ${CONTACT_INFO.phones[0]}. It reaches us once you press send there.`}
            </p>
            {hasPhotos && (
              <div className="w-full max-w-2xl rounded-xl border-2 border-green bg-green/5 p-4 sm:p-5 flex gap-4">
                <Paperclip className="w-6 h-6 text-green shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="type-sub text-[17px]">Don’t forget your photos or drawings</p>
                  <ol className="mt-1.5 list-decimal pl-5 text-[15px] flex flex-col gap-1">
                    {(sentVia === 'email'
                      ? ['In the email, select the paperclip.', 'Choose your photos, drawings or PDF.', 'Press send.']
                      : ['Press send on the message in WhatsApp.', 'In the same chat, select the paperclip or + button.', 'Choose your photos, drawings or PDF, and send them.']
                    ).map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              {sentVia === 'email' ? (
                <>
                  <a href={gmailLink(messageFor(sentVia), fields.company)} target="_blank" rel="noopener noreferrer" className="btn btn-enquire">Open in Gmail</a>
                  <a href={mailLink(messageFor(sentVia), fields.company)} className="btn btn-outline">Open email app</a>
                </>
              ) : (
                <a href={whatsappLink(messageFor(sentVia))} target="_blank" rel="noopener noreferrer" className="btn btn-enquire">Open WhatsApp again</a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigator.clipboard?.writeText(plain(messageFor(sentVia))).then(() => setCopied(true), () => undefined)}
              >
                {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />} {copied ? 'Copied' : 'Copy message'}
              </button>
            </div>
            <p className="w-full max-w-2xl rounded-lg bg-paper p-4 sm:p-5 text-[15px] whitespace-pre-wrap break-words">{plain(messageFor(sentVia))}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium text-green">
              <button type="button" className={textLink} onClick={() => setSentVia(null)}>Edit enquiry</button>
              <button type="button" className={textLink} onClick={startAgain}>Start a new enquiry</button>
              {sentVia === 'email' ? (
                <button type="button" className={textLink} onClick={() => switchTo('whatsapp')}>Use WhatsApp instead</button>
              ) : (
                <button type="button" className={textLink} onClick={() => switchTo('email')}>Use email instead</button>
              )}
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="rounded-xl border border-line bg-white">
            <Step number={1} title="What do you need?">
              <div role="radiogroup" aria-label="What do you need?" className="grid sm:grid-cols-2 gap-3">
                {NEEDS.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center gap-3.5 rounded-xl border-2 p-4 cursor-pointer transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-green ${need === option.id ? 'border-green bg-green/5' : 'border-line hover:border-steel'}`}
                  >
                    <input
                      type="radio"
                      name="need"
                      className="sr-only"
                      checked={need === option.id}
                      onChange={() => {
                        setNeed(option.id);
                        setErrors({});
                      }}
                    />
                    <option.icon className={`w-7 h-7 shrink-0 ${need === option.id ? 'text-green' : 'text-steel'}`} aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block type-sub text-[16px]">{option.title}</span>
                      <span className="block text-[14px] text-ink-soft">{option.text}</span>
                    </span>
                    <span className={`w-6 h-6 shrink-0 rounded-full border-2 inline-flex items-center justify-center ${need === option.id ? 'border-green bg-green text-white' : 'border-line'}`} aria-hidden="true">
                      {need === option.id && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                  </label>
                ))}
              </div>

              {need === 'catalogue' ? (
                <div key="catalogue" className="fade-in flex flex-col gap-5">
                  <ProductPicker />
                  {field('message', items.length ? 'More details (optional)' : 'Or write your enquiry', <textarea {...bind('message')} rows={3} maxLength={1500} className="field resize-y" />)}
                  {fields.partDescription.trim() && <p className="text-[14px] text-ink-soft">The custom part you described is also included in this enquiry.</p>}
                </div>
              ) : (
                <div key="custom" className="fade-in flex flex-col gap-5">
                  {field('partDescription', 'Describe the part', <textarea {...bind('partDescription')} rows={4} maxLength={1500} className="field resize-y" placeholder="What it is, and the machine or equipment it fits" />)}
                  <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
                    {field('partSize', 'Size (optional)', <input {...bind('partSize')} placeholder="e.g. 120 x 100 x 12 mm" />)}
                    {field('partMaterial', 'Material (optional)',
                      <select {...bind('partMaterial')}>
                        <option value="">Not sure</option>
                        {MATERIALS.map((material) => <option key={material}>{material}</option>)}
                      </select>)}
                    {field('partQuantity', 'Quantity (optional)', <input {...bind('partQuantity')} placeholder="e.g. 50 pcs" />)}
                  </div>
                  {items.length > 0 && (
                    <p className="text-[14px] text-ink-soft">
                      {items.length === 1 ? 'The catalogue product' : `The ${items.length} catalogue products`} on your list will also be included in this enquiry.
                    </p>
                  )}
                </div>
              )}
              <label className="flex items-start gap-3.5 rounded-xl bg-paper p-4 cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-5 h-5 shrink-0 accent-[var(--color-green)]" checked={hasPhotos} onChange={(event) => setHasPhotos(event.target.checked)} />
                <span>
                  <span className="block font-semibold">I have photos or drawings to send</span>
                  <span className="block text-[14px] text-ink-soft">You attach them yourself in WhatsApp or your email. We’ll show you how in the last step.</span>
                </span>
              </label>
            </Step>

            <Step number={2} title="Your details">
              <div className="grid sm:grid-cols-2 gap-5">
                {field('name', 'Your name', <input {...bind('name')} autoComplete="name" />)}
                {field('company', 'Company', <input {...bind('company')} autoComplete="organization" />)}
                {field('email', 'Email', <input {...bind('email')} type="email" autoComplete="email" />)}
                {field('phone', 'Phone', <input {...bind('phone')} type="tel" autoComplete="tel" />)}
              </div>
            </Step>

            <Step number={3} title="Send it to us">
              <div className="grid sm:grid-cols-2 gap-3">
                <button type="submit" value="whatsapp" className="btn btn-enquire btn-send">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" /> Send on WhatsApp
                </button>
                <button type="submit" value="email" className="btn btn-outline btn-send">
                  <Mail className="w-5 h-5" aria-hidden="true" /> Send by email
                </button>
              </div>
              <p className="text-[14px] text-ink-soft -mt-2" aria-live="polite">
                {hasPhotos ? 'Your message opens written out and ready. Attach your photos or drawings there.' : 'Your message opens written out and ready. Just press send.'}
              </p>
            </Step>
          </form>
        )}

        <aside aria-label="Contact details" className="rounded-xl overflow-hidden bg-forest text-white lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <div className="p-5 sm:p-6">
            <h2 className="type-sub text-xl">Or contact us directly</h2>
            <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-5 text-[15px]">
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-green-soft shrink-0 mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-green-soft tabular">{p}</a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-green-soft shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-green-soft break-all">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex gap-3 sm:col-span-2 lg:col-span-1">
                <MapPin className="w-5 h-5 text-green-soft shrink-0 mt-0.5" aria-hidden="true" />
                <a href={CONTACT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-green-soft">
                  {CONTACT_INFO.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                  <span className="block mt-1 text-green-soft link-underline">Open in Google Maps</span>
                </a>
              </li>
            </ul>
          </div>
          <iframe
            title="Map: Major Industrial Estate, Waliv, Vasai East"
            src={CONTACT_INFO.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block w-full h-72 lg:h-[min(20rem,38svh)] border-0 bg-line"
          />
        </aside>
      </div>
    </div>
  );
}
