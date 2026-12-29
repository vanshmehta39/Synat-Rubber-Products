import { Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CONTACT_INFO } from '../data/catalog';
import { ALL_PRODUCTS, getProduct, shortTitle, viewTransitionName } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const CUSTOM = 'Custom part (not in the catalogue)';
const GENERAL = 'General enquiry';

type Fields = { name: string; company: string; email: string; phone: string; product: string; quantity: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[0-9\s.-]{6,20}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.company.trim()) e.company = 'Enter your company name.';
  if (!emailPattern.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.';
  if (f.phone.trim() && !phonePattern.test(f.phone.trim())) e.phone = 'Enter a phone number with digits only, e.g. +91 98765 43210.';
  if (!f.message.trim()) e.message = 'Enter what you need.';
  return e;
}

/** The WhatsApp message, in the order the sales desk reads it. Empty fields are left out. */
function draftMessage(f: Fields): string {
  const product = ALL_PRODUCTS.find((p) => p.title === f.product);
  const rows = [
    ['Name', f.name],
    ['Company', f.company],
    ['Email', f.email],
    ['Phone', f.phone],
    ['Product', product ? `${f.product}, part code ${product.partCode}` : f.product],
    ['Quantity', f.quantity],
  ];
  return [
    '*New enquiry from the Synat website*',
    '',
    ...rows.filter(([, value]) => value.trim()).map(([label, value]) => `*${label}:* ${value.trim()}`),
    '',
    '*Requirement:*',
    f.message.trim(),
  ].join('\n');
}

const whatsappLink = (message: string) => `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;

export function EnquiryPage() {
  useDocumentTitle('Send an enquiry');
  const [params] = useSearchParams();
  const preset = getProduct(params.get('product') ?? undefined);

  const [fields, setFields] = useState<Fields>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: preset ? preset.title : GENERAL,
    quantity: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  // Set once the form has been handed over to WhatsApp.
  const [draft, setDraft] = useState<string | null>(null);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const message = draftMessage(fields);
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
              </div>
              <p className="text-[14px] text-ink-soft">
                No WhatsApp? Email <a className="text-green font-medium link-underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>.
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" noValidate onSubmit={onSubmit} className="mt-10 flex flex-col gap-6" exit={{ opacity: 0 }}>
              {preset && (
                <div className="flex items-center gap-4 rounded-lg border border-line bg-white p-3 pr-5">
                  <img src={preset.image} alt="" style={viewTransitionName(preset.id)} className="w-24 aspect-[2/1] object-cover rounded" />
                  <div className="min-w-0">
                    <p className="text-[13px] text-ink-soft">Enquiring about</p>
                    <p className="type-sub text-[16px] truncate">{shortTitle(preset)}</p>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                {field('name', 'Your name', <input {...aria('name')} autoComplete="name" className="field" value={fields.name} onChange={set('name')} />)}
                {field('company', 'Company', <input {...aria('company')} autoComplete="organization" className="field" value={fields.company} onChange={set('company')} />)}
                {field('email', 'Work email', <input {...aria('email')} type="email" autoComplete="email" className="field" value={fields.email} onChange={set('email')} />)}
                {field('phone', 'Phone', <input {...aria('phone')} type="tel" autoComplete="tel" className="field" value={fields.phone} onChange={set('phone')} />)}
              </div>

              <div className="grid sm:grid-cols-[2fr_1fr] gap-5">
                {field('product', 'Product',
                  <select {...aria('product')} className="field" value={fields.product} onChange={set('product')}>
                    <option>{GENERAL}</option>
                    <option>{CUSTOM}</option>
                    <optgroup label="Catalogue products">
                      {ALL_PRODUCTS.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)}
                    </optgroup>
                  </select>)}
                {field('quantity', 'Quantity (optional)', <input {...aria('quantity')} inputMode="numeric" className="field" placeholder="e.g. 500 pcs" value={fields.quantity} onChange={set('quantity')} />)}
              </div>

              {field('message', 'What do you need?',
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
