import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProduct, shortTitle } from '../lib/products';

/** Products shown inside the ring. Chosen for photos with a centred subject. */
const FEATURED_IDS = ['or-nbr-90', 'hus-fkm-85', 'wh-or-api6a', 'dmg-nbr-70', 'mos2-ma-fkm', 'scb-nr-60'];
const FEATURED = FEATURED_IDS.map((id) => getProduct(id)!).filter(Boolean);

const FACTS = [
  { value: '1977', label: 'Making seals in Vasai' },
  { value: 'ISO 9001:2015', label: 'Certified quality system' },
  { value: '22', label: 'Product lines' },
  { value: '20,000 psi', label: 'Highest rated wellhead seals' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const product = FEATURED[index];

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FEATURED.length), 4200);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  return (
    <section className="relative bg-forest text-white overflow-hidden">
      <div className="container-site grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-8 items-center pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-xl">
          <motion.p
            className="text-green-soft text-[15px] font-medium mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Rubber seals and elastomer parts for oil & gas and industry
          </motion.p>
          <motion.h1
            className="type-display text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Seals that hold when the pressure is on.
          </motion.h1>
          <motion.p
            className="mt-6 text-[17px] sm:text-lg leading-relaxed text-white/80 max-w-[34rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            O-rings, hammer union seals, BOP and wellhead seals, vee packings and custom moulded parts, made to API,
            AS568 and ISO standards in our Vasai factory.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <Link to="/products" viewTransition className="btn btn-light">
              Browse products
            </Link>
            <Link to="/enquiry" viewTransition className="btn btn-enquire">
              Send enquiry
            </Link>
          </motion.div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[30rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative aspect-square">
            {/* The O-ring: draws itself in, echoing the arc in the Synat logo. */}
            <svg viewBox="0 0 500 500" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="250" cy="250" r="226" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="34" />
              <motion.circle
                cx="250"
                cy="250"
                r="226"
                fill="none"
                stroke="var(--color-green-soft)"
                strokeWidth="34"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.94 }}
                transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
              />
              <motion.circle
                cx="250"
                cy="250"
                r="226"
                fill="none"
                stroke="var(--color-red)"
                strokeWidth="34"
                strokeLinecap="round"
                initial={{ pathLength: 0, pathOffset: 0.955, opacity: 0 }}
                animate={{ pathLength: 0.03, pathOffset: 0.955, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              />
            </svg>

            <div className="absolute inset-[11%] rounded-full overflow-hidden bg-forest-deep ring-1 ring-white/10">
              <AnimatePresence initial={false}>
                <motion.img
                  key={product.id}
                  src={product.image}
                  alt={product.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0, delay: 0.9 } }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <Link
              to={`/products/${product.id}`}
              viewTransition
              className="group min-w-0"
              aria-live="polite"
            >
              <span className="block text-[13px] text-white/60 tabular">{product.partCode}</span>
              <span className="block type-sub text-lg truncate group-hover:text-green-soft transition-colors">
                {shortTitle(product)}
              </span>
            </Link>
            <div className="flex gap-1.5 shrink-0" role="tablist" aria-label="Featured products">
              {FEATURED.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={shortTitle(item)}
                  onClick={() => setIndex(i)}
                  className="relative h-2.5 w-2.5 rounded-full bg-white/25 hover:bg-white/50 transition-colors"
                >
                  {i === index && (
                    <motion.span layoutId="hero-dot" className="absolute inset-0 rounded-full bg-green-soft" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={`py-6 lg:py-7 ${i % 2 === 1 ? 'pl-5 border-l border-white/10' : ''} ${
                i >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''
              } ${i === 2 ? 'lg:pl-5 lg:border-l' : ''}`}
            >
              <dt className="sr-only">{fact.label}</dt>
              <dd className="type-heading text-xl sm:text-[1.75rem] text-white tabular">{fact.value}</dd>
              <dd className="text-[14px] text-white/65 mt-1">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
