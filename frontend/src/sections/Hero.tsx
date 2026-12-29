import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SealAssembly } from '../components/SealAssembly';

const FACTS = [
  { value: '1977', label: 'Making seals in Vasai' },
  { value: 'ISO 9001:2015', label: 'Certified quality system' },
  { value: '22', label: 'Product lines' },
  { value: '22,500 psi', label: 'Highest rated wellhead seals' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="hero-field relative text-white overflow-hidden flex flex-col lg:min-h-[calc(100svh-var(--header-h))]">
      <div className="relative flex-1 flex items-center">
        <div className="container-site relative grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center py-12 lg:py-8">
          <motion.div
            className="max-w-[54rem] 2xl:max-w-[46vw]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h1 className="type-display text-[clamp(2.5rem,1.4rem+3.5vw,7.5rem)]">Seals that hold when the pressure is on.</h1>
            <p className="mt-6 text-[17px] sm:text-lg 2xl:text-xl leading-relaxed text-white/90 max-w-[36em]">
              BOP, wellhead and hammer union seals along with O-rings, vee packings and custom moulded components,
              manufactured at our Vasai facility adhering strictly to ISO and AS568 specifications.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products" viewTransition className="btn btn-light">
                Browse products
              </Link>
              <Link to="/enquiry" viewTransition className="btn btn-enquire">
                Send enquiry
              </Link>
            </div>
          </motion.div>

          <SealAssembly />
        </div>
      </div>

      <div className="relative bg-forest-deep">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={`py-6 lg:py-7 ${i % 2 === 1 ? 'pl-5 border-l border-white/10' : ''} ${
                i >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''
              } ${i === 2 ? 'lg:pl-5 lg:border-l' : ''}`}
            >
              <dt className="sr-only">{fact.label}</dt>
              <dd className="type-heading text-xl sm:text-[1.75rem] lg:text-[clamp(1.25rem,1.9vw,2.25rem)] text-white tabular">{fact.value}</dd>
              <dd className="text-[14px] text-white/65 mt-1">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
