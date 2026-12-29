import { Expand } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Lightbox } from '../components/Lightbox';
import { PROCESS_STEPS, SUPPORT_UTILITIES, type ProcessStep } from '../data/catalog';

export function Manufacturing() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<ProcessStep | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // On large screens, the step nearest the middle of the viewport becomes active.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    if (!mq.matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeZoom = useCallback(() => setZoom(null), []);
  const step = PROCESS_STEPS[active];

  return (
    <section id="manufacturing" className="bg-white py-16 sm:py-20 lg:py-28 scroll-mt-20 border-y border-line">
      <div className="container-site">
        <div className="settle max-w-2xl mb-12">
          <h2 className="type-heading section-title">Made start to finish in Vasai</h2>
          <p className="mt-3 section-lead">
            Every seal is compounded, moulded and finished in our own plant, so we control the rubber from raw polymer to
            final inspection.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 2xl:gap-24">
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <button
                type="button"
                onClick={() => setZoom(step)}
                className="group relative block w-full aspect-[8/5] rounded-xl overflow-hidden bg-paper"
                aria-label={`Enlarge photo: ${step.title}`}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={step.image}
                    src={step.image}
                    alt={step.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <span className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-white/90 text-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <p className="mt-3 text-[14px] text-ink-soft">
                Step {active + 1} of {PROCESS_STEPS.length}: {step.title}
              </p>
            </div>
          </div>

          <ol className="flex flex-col">
            {PROCESS_STEPS.map((item, i) => (
              <li
                key={item.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                onMouseEnter={() => setActive(i)}
                className="relative grid grid-cols-[3rem_1fr] gap-x-4 py-6 lg:py-9 border-b border-line last:border-b-0"
              >
                <span
                  className={`type-heading text-[1.75rem] tabular transition-colors duration-300 ${
                    i === active ? 'text-green' : 'text-steel/70'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="type-sub text-xl text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-ink-soft 2xl:text-lg max-w-xl">{item.description}</p>
                  <button
                    type="button"
                    onClick={() => setZoom(item)}
                    className="lg:hidden mt-4 block w-full rounded-md overflow-hidden"
                    aria-label={`Enlarge photo: ${item.title}`}
                  >
                    <img src={item.image} alt={item.imageAlt} loading="lazy" className="w-full aspect-[8/5] object-cover" />
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <h3 className="type-sub text-lg mb-4">Supporting the line</h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {SUPPORT_UTILITIES.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setZoom(item)}
                className="settle group flex gap-4 items-center text-left bg-paper rounded-lg p-3 pr-5 border border-transparent hover:border-line transition-colors"
              >
                <img src={item.image} alt={item.imageAlt} loading="lazy" className="w-28 sm:w-36 aspect-[8/5] object-cover rounded-md shrink-0" />
                <span>
                  <span className="block type-sub text-[16px] group-hover:text-green transition-colors">{item.title}</span>
                  <span className="block text-[14px] text-ink-soft mt-1">{item.description}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox image={zoom && { src: zoom.image, alt: zoom.imageAlt, caption: zoom.title }} onClose={closeZoom} />
    </section>
  );
}
