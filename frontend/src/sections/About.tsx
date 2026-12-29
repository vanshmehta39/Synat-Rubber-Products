import { BadgeCheck } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Lightbox } from '../components/Lightbox';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/catalog';

const OFFER = [
  { title: 'O-rings', text: 'Designed to the Parker catalogue in NBR, Viton®, EPDM, HNBR and silicone.' },
  { title: 'Hydraulic packings', text: 'Vee packings, back-up rings and bonded seals built for heavy, cyclic duty.' },
  { title: 'Oilfield seals', text: 'Hammer union, BOP, wellhead, gas lift and valve seals to API standards.' },
  { title: 'Custom parts', text: 'Moulded to your drawing or sample, from one-off replacements to OEM batches.' },
];

export function About() {
  const [certOpen, setCertOpen] = useState(false);
  const close = useCallback(() => setCertOpen(false), []);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 scroll-mt-20">
      <div className="container-site grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-20 2xl:gap-28">
        <div>
          <h2 className="type-heading section-title max-w-[22em]">A company that has made seals for nearly fifty years</h2>
          <div className="mt-6 flex flex-col gap-4 section-lead max-w-[42em]">
            <p>
              Late Shri Virendrakumar V Mehta founded Synat Rubber Products in 1977 with a commitment to precise
              compounding, dependable tolerances and lasting customer trust. The company has served the oil & gas industry
              ever since.
            </p>
            <p>
              Today Synat is led by proprietor Vishal V Mehta. We make O-rings, hydraulic packings and a wide range of allied
              synthetic rubber parts for oil & gas, automotive, hydraulics, pneumatics and industrial machinery, helping
              customers cut downtime and keep equipment running.
            </p>
          </div>

          <h3 className="type-sub text-lg mt-12 mb-5">What we make</h3>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {OFFER.map((item) => (
              <div key={item.title} className="settle border-t-2 border-green pt-3">
                <dt className="type-sub text-[17px] text-ink">{item.title}</dt>
                <dd className="mt-1 text-[15px] text-ink-soft">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-5">
          <figure className="settle bg-white rounded-lg border border-line overflow-hidden grid grid-cols-[minmax(0,9rem)_1fr] sm:grid-cols-[minmax(0,12rem)_1fr]">
            <img
              src={BRAND_ASSETS.founderPhoto}
              alt="Late Shri Virendrakumar V Mehta, founder of Synat Rubber Products"
              width={600}
              height={800}
              loading="lazy"
              className="w-full h-full object-cover aspect-[3/4]"
            />
            <figcaption className="p-5 sm:p-6 flex flex-col justify-center">
              <span className="text-[14px] text-green font-medium">Founder</span>
              <span className="type-sub text-xl text-ink mt-1">Late Shri Virendrakumar V Mehta</span>
              <span className="text-[15px] text-ink-soft mt-2">Founded Synat Rubber Products in 1977.</span>
            </figcaption>
          </figure>

          <figure className="settle bg-white rounded-lg border border-line overflow-hidden grid grid-cols-[minmax(0,9rem)_1fr] sm:grid-cols-[minmax(0,12rem)_1fr]">
            <img
              src={BRAND_ASSETS.proprietorPhoto}
              alt="Vishal V Mehta, proprietor of Synat Rubber Products"
              width={450}
              height={600}
              loading="lazy"
              className="w-full h-full object-cover aspect-[3/4]"
            />
            <figcaption className="p-5 sm:p-6 flex flex-col justify-center">
              <span className="text-[14px] text-green font-medium">Proprietor</span>
              <span className="type-sub text-xl text-ink mt-1">Vishal V Mehta</span>
              <span className="text-[15px] text-ink-soft mt-2">Leading Synat for more than 25 years.</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 text-[15px] font-medium text-green link-underline self-start"
              >
                Connect on LinkedIn
              </a>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() => setCertOpen(true)}
            className="group bg-forest text-white rounded-lg p-5 sm:p-6 flex items-center gap-5 text-left hover:bg-green transition-colors"
          >
            <img
              src={BRAND_ASSETS.isoCertificate}
              alt=""
              loading="lazy"
              className="w-20 sm:w-24 shrink-0 rounded shadow-lg rotate-[-3deg] group-hover:rotate-0 transition-transform duration-300"
            />
            <span>
              <span className="flex items-center gap-2 type-sub text-lg">
                <BadgeCheck className="w-5 h-5 text-green-soft" aria-hidden="true" /> ISO 9001:2015 certified
              </span>
              <span className="block text-[14px] text-white/75 mt-1">Valid {CONTACT_INFO.isoValidity}. Select to view the certificate.</span>
            </span>
          </button>
        </div>
      </div>

      <Lightbox
        image={certOpen ? { src: BRAND_ASSETS.isoCertificate, alt: 'Synat Rubber Products ISO 9001:2015 certificate of registration' } : null}
        onClose={close}
      />
    </section>
  );
}
