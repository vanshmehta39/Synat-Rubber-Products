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
type Status = { state: 'idle' | 'sending' } | { state: 'sent' } | { state: 'error'; message: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[0-9\s.-]{6,20}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.company.trim()) e.company = 'Enter your company name.';
  if (!emailPattern.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.';
  if (f.phone.trim() && !phonePattern.test(f.phone.trim())) e.phone = 'Enter a phone number with digits only, e.g. +91 98765 43210.';
  if (!f.message.trim()) e.message = 'Tell us what you need: size, material, pressure or a part number.';
  return e;
}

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
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus({ state: 'sending' });
    try {
      const notes = [fields.quantity.trim() && `Quantity: ${fields.quantity.trim()}`, fields.message.trim()].filter(Boolean).join('\n\n');
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fields.name, company: fields.company, email: fields.email, phone: fields.phone, product: fields.product, notes }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        const direct = `Please email ${CONTACT_INFO.email} or call ${CONTACT_INFO.phones[0]}.`;
        const message =
          response.status === 503
            ? `Online enquiries aren’t available at the moment. ${direct}`
            : response.status === 429
              ? `You’ve sent several enquiries in a short time. Wait 15 minutes, or ${direct.charAt(0).toLowerCase()}${direct.slice(1)}`
              : (result.error ?? `The enquiry could not be sent. ${direct}`);
        setStatus({ state: 'error', message });
        return;
      }
      setStatus({ state: 'sent' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStatus({ state: 'error', message: `The enquiry service could not be reached. Check your connection, or email ${CONTACT_INFO.email}.` });
    }
  }

  const field = (key: keyof Fields, label: string, input: ReactNode, hint?: string) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`f-${key}`} className="text-[15px] font-medium text-ink">
        {label}
      </label>
      {input}
      {hint && !errors[key] && <p className="text-[13px] text-ink-soft">{hint}</p>}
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
    <div className="container-site py-10 lg:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-start">
      <div>
        <h1 className="type-heading text-3xl sm:text-[2.6rem]">Send an enquiry</h1>
        <p className="mt-3 text-ink-soft text-[17px] max-w-xl">
          Tell us what you need and we’ll reply with a quote and lead time.
        </p>

        <AnimatePresence mode="wait">
          {status.state === 'sent' ? (
            <motion.div
              key="sent"
              className="mt-10 rounded-lg border border-line bg-white p-8 sm:p-10 flex flex-col items-start gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              role="status"
            >
              <svg viewBox="0 0 52 52" className="w-14 h-14" aria-hidden="true">
                <circle cx="26" cy="26" r="23" fill="none" stroke="var(--color-line)" strokeWidth="4" />
                <motion.circle cx="26" cy="26" r="23" fill="none" stroke="var(--color-green)" strokeWidth="4" strokeLinecap="round"
                  style={{ rotate: -90, transformOrigin: '50% 50%' }}
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: 'easeOut' }} />
                <motion.path d="M16 27 l7 7 l13 -15" fill="none" stroke="var(--color-green)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.55 }} />
              </svg>
              <h2 className="type-heading text-2xl">Enquiry sent</h2>
              <p className="text-ink-soft max-w-md">
                Thank you, {fields.name.split(' ')[0]}. We’ve received your enquiry about {fields.product} and will reply to {fields.email}.
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                <Link to="/products" viewTransition className="btn btn-primary">Back to products</Link>
                <button type="button" className="btn btn-outline" onClick={() => { setStatus({ state: 'idle' }); setFields((f) => ({ ...f, message: '', quantity: '' })); }}>
                  Send another enquiry
                </button>
              </div>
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
                {field('phone', 'Phone (optional)', <input {...aria('phone')} type="tel" autoComplete="tel" className="field" value={fields.phone} onChange={set('phone')} />)}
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
                <textarea {...aria('message')} rows={6} className="field resize-y" value={fields.message} onChange={set('message')} />,
                'Include size or part number, material, operating pressure and temperature, and the equipment it goes into.')}

              <AnimatePresence>
                {status.state === 'error' && (
                  <motion.p role="alert" className="rounded-md bg-red/8 border border-red/30 text-red-dark px-4 py-3 text-[15px]"
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status.state === 'sending'} className="btn btn-enquire px-7 disabled:opacity-70 disabled:cursor-wait">
                  {status.state === 'sending' ? 'Sending…' : 'Send enquiry'}
                </button>
                <p className="text-[13px] text-ink-soft">We only use your details to reply to this enquiry.</p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <aside className="lg:sticky lg:top-28 rounded-lg bg-forest text-white p-6 sm:p-8 flex flex-col gap-6">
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
      </aside>
    </div>
  );
}
