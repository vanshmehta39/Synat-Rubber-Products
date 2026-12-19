import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, PRODUCTS } from '../data/catalog';

const DEFAULT_OPTIONS = [
  '‘O’-Rings (AS568A / ISO 3601)',
  'Bonded Seals (DIN 7603 / ISO 16527)',
  'Vee Packing Sets (Chevron Seals)',
  'HYCAR® / Wellhead / BOP Seals',
  'Custom Molded Rubber Solution',
];

interface ContactSectionProps {
  selectedProductTitle: string | null;
  onClearSelectedProduct: () => void;
}

export function ContactSection({
  selectedProductTitle,
  onClearSelectedProduct,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(DEFAULT_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const productOptions = (() => {
    const set = new Set<string>(DEFAULT_OPTIONS);
    PRODUCTS.forEach((p) => set.add(p.title));
    if (selectedProductTitle) set.add(selectedProductTitle);
    return Array.from(set);
  })();

  useEffect(() => {
    if (selectedProductTitle) {
      setProduct(selectedProductTitle);
      setStatusMessage('');
      const timer = setTimeout(() => {
        document.getElementById('inq-notes')?.focus();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [selectedProductTitle]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setStatusMessage('');

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedCompany) {
      setError('Please enter your name and company name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          company: trimmedCompany,
          email: trimmedEmail,
          product,
          notes: notes.trim(),
        }),
      });
      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setError(result.error ?? 'Unable to send your enquiry. Please try again.');
        return;
      }

      setStatusMessage(result.message ?? 'Your enquiry has been sent successfully.');
      setName('');
      setCompany('');
      setEmail('');
      setNotes('');
      onClearSelectedProduct();
    } catch {
      setError('Unable to reach the enquiry service. Please try again later.');
    }
  };

  return (
    <section
      id="contact-us"
      className="py-16 bg-[#F7F9FC] scroll-mt-[80px]"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-[#191C1E]">
            Contact Us
          </h2>

          <div className="flex flex-col gap-2 pt-2 border-t border-[#C4C6CF]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#031F41] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[14px] leading-[20px] font-medium text-[#191C1E]">
                {CONTACT_INFO.email}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#031F41] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[14px] leading-[20px] font-medium text-[#191C1E] tabular-nums">
                {CONTACT_INFO.phones[0]} / {CONTACT_INFO.phones[1]}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#031F41] mt-1 shrink-0" aria-hidden="true" />
              <span className="font-body text-[14px] leading-[22px] font-normal text-[#44474E]">
                {CONTACT_INFO.address}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <div className="bg-white border border-[#C4C6CF] rounded-md p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded bg-[#031F41] text-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-[16px] leading-[24px] font-semibold text-[#191C1E]">
                    Connect on LinkedIn
                  </span>
                </div>
              </div>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-1 bg-[#F2F4F7] text-[#031F41] rounded border border-[#031F41] font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium hover:bg-[#ECEEF1] transition-colors duration-100 shrink-0"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-[#C4C6CF] rounded-md p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="flex flex-col gap-1">
            <label
              htmlFor="inq-name"
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#191C1E]"
            >
              Your Name
            </label>
            <input
              id="inq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rajesh Kulkarni"
              className="rounded border border-[#C4C6CF] bg-[#F7F9FC] px-4 py-2 font-body text-[14px] leading-[22px] text-[#191C1E] focus:border-[#031F41] focus:outline-none focus:ring-0"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="inq-company"
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#191C1E]"
            >
              Company Name
            </label>
            <input
              id="inq-company"
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Praveen Industries"
              className="rounded border border-[#C4C6CF] bg-[#F7F9FC] px-4 py-2 font-body text-[14px] leading-[22px] text-[#191C1E] focus:border-[#031F41] focus:outline-none focus:ring-0"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="inq-email"
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#191C1E]"
            >
              Work Email
            </label>
            <input
              id="inq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.com"
              className="rounded border border-[#C4C6CF] bg-[#F7F9FC] px-4 py-2 font-body text-[14px] leading-[22px] text-[#191C1E] focus:border-[#031F41] focus:outline-none focus:ring-0"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="inq-compound"
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#191C1E]"
            >
              Product / Compound
            </label>
            <select
              id="inq-compound"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="rounded border border-[#C4C6CF] bg-[#F7F9FC] px-4 py-2 font-body text-[14px] leading-[22px] text-[#191C1E] focus:border-[#031F41] focus:outline-none focus:ring-0"
            >
              {productOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1">
            <label
              htmlFor="inq-notes"
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#191C1E]"
            >
              Enquiry
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Required Shore A hardness, operating temperature, or drawing reference..."
              className="rounded border border-[#C4C6CF] bg-[#F7F9FC] px-4 py-2 font-body text-[14px] leading-[22px] text-[#191C1E] focus:border-[#031F41] focus:outline-none focus:ring-0"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
            <span
              className={`font-body text-[14px] leading-[22px] ${
                error ? 'text-[#BA1A1A]' : 'text-[#031F41]'
              }`}
              aria-live="polite"
            >
              {error ?? statusMessage}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-[#031F41] text-white rounded border border-[#031F41] font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-100 hover:bg-[#1D3557] cursor-pointer"
            >
              <span>Send Technical Inquiry</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
