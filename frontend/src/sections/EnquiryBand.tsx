import { Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/catalog';

export function EnquiryBand() {
  return (
    <section className="bg-forest text-white">
      <div className="container-site py-16 lg:py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
          <h2 className="type-heading text-3xl sm:text-[2.4rem] max-w-2xl">Have a drawing, a sample or a part number?</h2>
          <p className="mt-4 text-white/80 text-[17px] max-w-xl">
            Tell us what you need sealed, the pressure and temperature, and the quantity. We reply with a quote and lead time.
          </p>
          <p className="mt-3 text-white/80 text-[15px]">
            Or call{' '}
            <a href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`} className="text-white font-medium tabular link-underline whitespace-nowrap">
              {CONTACT_INFO.phones[0]}
            </a>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
          <Link to="/enquiry" viewTransition className="btn btn-enquire">
            Send enquiry
          </Link>
          <a href={BRAND_ASSETS.cataloguePdf} download className="btn btn-ghost-light">
            <Download className="w-4 h-4" aria-hidden="true" /> Download catalogue (PDF, 6.5 MB)
          </a>
        </div>
      </div>
    </section>
  );
}
