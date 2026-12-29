import { Mail, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CONTACT_INFO } from '../data/catalog';
import { enquiryList, useEnquiryList, type EnquiryItem } from '../lib/enquiryList';
import { ALL_PRODUCTS, getProduct, shortTitle } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';

type Fields = { name: string; company: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[0-9\s.-]{6,20}$/;

function validate(f: Fields, hasProducts: boolean): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.company.trim()) e.company = 'Enter your company name.';
  if (!emailPattern.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.';
  if (f.phone.trim() && !phonePattern.test(f.phone.trim())) e.phone = 'Enter a phone number with digits only, e.g. +91 98765 43210.';
  if (!f.message.trim() && !hasProducts) e.message = 'Enter what you need.';
  return e;
}

/** The WhatsApp message, in the order the sales desk reads it. Empty fields are left out. */
function draftMessage(f: Fields, items: EnquiryItem[]): string {
  const rows = [
    ['Name', f.name],
    ['Company', f.company],
    ['Email', f.email],
    ['Phone', f.phone],
  ];
  const products = items.flatMap((item, i) => {
    const product = getProduct(item.id);
    if (!product) return [];
    const line = `${i + 1}. ${product.title}, part code ${product.partCode}`;
    return item.quantity.trim() ? [line, `    Quantity: ${item.quantity.trim()}`] : [line];
  });
  return [
    '*New enquiry from the Synat website*',
    '',
    ...rows.filter(([, value]) => value.trim()).map(([label, value]) => `*${label}:* ${value.trim()}`),
    ...(products.length ? ['', '*Products:*', ...products] : []),
    ...(f.message.trim() ? ['', '*Requirement:*', f.message.trim()] : []),
  ].join('\n');
}

const whatsappLink = (message: string) => `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;

export function EnquiryPage() {
  useDocumentTitle('Send an enquiry');
  const [params] = useSearchParams();
  const preset = params.get('product');
  const items = useEnquiryList();

  const [fields, setFields] = useState<Fields>({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  // Set once the form has been handed over to WhatsApp.
  const [draft, setDraft] = useState<string | null>(null);

  // Links such as /enquiry?product=or-nbr-90 put that product on the list.
  useEffect(() => {
    if (preset && getProduct(preset)) enquiryList.add(preset);
  }, [preset]);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(fields, items.length > 0);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const message = draftMessage(fields, items);
    const tab = window.open(whatsappLink(message), '_blank');
    if (tab) tab.opener = null;
    // If the browser blocked the new tab, the next screen has a link to open it.
    setDraft(message);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const field = (key: keyof Fields, label: string, input: ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`f-${key}`} className="text-[15px] font-medium text-ink">
        {label}
      </label>
      {input}
      <AnimatePresence>
        {errors[key] && (
          <motion.p
            id={`e-${key}`}
            className="text-[13px] text-red"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {errors[key]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
  const aria = (key: keyof Fields) => ({ id: `f-${key}`, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `e-${key}` : undefined });

  return (
    <div className="container-site py-10 lg:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16">
      <div>
        <h1 className="type-heading section-title">Send an enquiry</h1>

        <AnimatePresence mode="wait">
          {draft ? (
            <motion.div
              key="draft"
              className="mt-10 rounded-xl border border-line bg-white p-6 sm:p-10 flex flex-col items-start gap-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              role="status"
            >
              <h2 className="type-heading text-2xl">Press send in WhatsApp to finish</h2>
              <p className="text-ink-soft max-w-xl">
                Your enquiry is written out in a WhatsApp chat with {CONTACT_INFO.phones[0]}. It reaches us once you press send there.
              </p>
              <p className="w-full max-w-xl rounded-lg bg-paper p-4 sm:p-5 text-[15px] whitespace-pre-line break-words">{draft.replace(/^\*(.+?)\*/gm, '$1')}</p>
              <div className="flex flex-wrap gap-3">
                <a href={whatsappLink(draft)} target="_blank" rel="noopener noreferrer" className="btn btn-enquire">Open WhatsApp again</a>
                <button type="button" className="btn btn-outline" onClick={() => setDraft(null)}>Edit enquiry</button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    enquiryList.clear();
                    setFields((f) => ({ ...f, message: '' }));
                    setDraft(null);
                  }}
                >
                  Start a new enquiry
                </button>
              </div>
              <p className="text-[14px] text-ink-soft">
                No WhatsApp? Email <a className="text-green font-medium link-underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>.
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" noValidate onSubmit={onSubmit} className="mt-10 flex flex-col gap-6" exit={{ opacity: 0 }}>
              <fieldset>
                <legend className="text-[15px] font-medium text-ink mb-2">Products</legend>
                {items.length > 0 && (
                  <ul className="mb-3 rounded-xl border border-line bg-white divide-y divide-line">
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const product = getProduct(item.id)!;
                        const name = shortTitle(product);
                        return (
                          <motion.li key={item.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 p-3">
                              <img src={product.image} alt="" className="w-20 aspect-[8/5] object-cover rounded-md" />
                              <div className="min-w-0 flex-1 basis-32">
                                <Link to={`/products/${product.id}`} viewTransition className="type-sub text-[16px] hover:text-green">{name}</Link>
                                <p className="text-[13px] text-ink-soft tabular">{product.partCode}</p>
                              </div>
                              <input
                                className="field max-w-36"
                                aria-label={`Quantity of ${name}`}
                                placeholder="Quantity"
                                value={item.quantity}
                                onChange={(event) => enquiryList.setQuantity(item.id, event.target.value)}
                              />
                              <button type="button" onClick={() => enquiryList.remove(item.id)} aria-label={`Remove ${name}`} className="w-10 h-10 inline-flex items-center justify-center rounded-md text-ink-soft hover:text-red hover:bg-paper">
                                <X className="w-5 h-5" />
                              </button>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                )}
                <select aria-label="Add a product" className="field" value="" onChange={(event) => enquiryList.add(event.target.value)}>
                  <option value="" disabled>{items.length ? 'Add another product' : 'Choose a product'}</option>
                  {ALL_PRODUCTS.filter((p) => !items.some((item) => item.id === p.id)).map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
                {items.length === 0 && <p className="mt-1.5 text-[14px] text-ink-soft">Leave this empty for a custom part or a general enquiry.</p>}
              </fieldset>

              <div className="grid sm:grid-cols-2 gap-5">
                {field('name', 'Your name', <input {...aria('name')} autoComplete="name" className="field" value={fields.name} onChange={set('name')} />)}
                {field('company', 'Company', <input {...aria('company')} autoComplete="organization" className="field" value={fields.company} onChange={set('company')} />)}
                {field('email', 'Work email', <input {...aria('email')} type="email" autoComplete="email" className="field" value={fields.email} onChange={set('email')} />)}
                {field('phone', 'Phone', <input {...aria('phone')} type="tel" autoComplete="tel" className="field" value={fields.phone} onChange={set('phone')} />)}
              </div>

              {field('message', items.length ? 'Anything else? (optional)' : 'What do you need?',
                <textarea {...aria('message')} rows={6} maxLength={1500} className="field resize-y" value={fields.message} onChange={set('message')} />)}

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-enquire px-7">
                  Send on WhatsApp
                </button>
                <p className="text-[14px] text-ink-soft">Opens WhatsApp with your enquiry written out, ready to send.</p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <aside className="rounded-xl overflow-hidden bg-forest text-white flex flex-col">
        <div className="p-6 sm:p-8 flex flex-col gap-6">
        <h2 className="type-sub text-xl">Or contact us directly</h2>
        <ul className="flex flex-col gap-5 text-[15px]">
          <li className="flex gap-3">
            <Phone className="w-5 h-5 text-green-soft shrink-0 mt-0.5" aria-hidden="true" />
            <span className="flex flex-col">
              {CONTACT_INFO.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-green-soft tabular">{p}</a>
              ))}
            </span>
          </li>
          <li className="flex gap-3">
            <Mail className="w-5 h-5 text-green-soft shrink-0 mt-0.5" aria-hidden="true" />
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-green-soft break-all">{CONTACT_INFO.email}</a>
          </li>
          <li className="flex gap-3">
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
          className="block w-full flex-1 min-h-80 border-0 bg-line"
        />
      </aside>
    </div>
  );
}
