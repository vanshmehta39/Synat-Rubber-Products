import { Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

/*
 * An exploded view of the main seal types. Each part is a separate render in
 * public/assets/seals/, all taken by the same camera with no perspective, so
 * moving a part along its axis is a plain 2D shift: AXIS, in % of its own width.
 * `closed` and `open` are positions along that axis; far parts are drawn first.
 */
const AXIS = { x: 27.676, y: -21.106 };

const PARTS = [
  {
    image: 'hammer', closed: -0.98, open: -2.225, to: '/products/hus-fkm-85', name: 'Hammer union seals',
    text: 'Seal mud pump discharge lines and standpipe manifolds on drilling rigs.', spec: '3,000 to 15,000+ psi',
  },
  {
    image: 'oring', closed: -0.67, open: -1.495, to: '/products/or-nbr-90', name: 'O-rings',
    text: 'Static and dynamic sealing in NBR, Viton®, EPDM, HNBR and silicone.', spec: '0.8 mm to 7.6 m inside diameter',
  },
  {
    image: 'backup', closed: -0.52, open: -0.995, to: '/products/bur-ptfe-90d', name: 'Back-up rings',
    text: 'PTFE rings that stop an O-ring extruding under cyclic pressure.', spec: '10,000+ psi',
  },
  {
    image: 'vee', closed: -0.1, open: 0.075, to: '/products/vp-nbr-90', name: 'Vee packing sets',
    text: 'Multi-lip chevron stacks with male and female adapters, shown cut open.', spec: 'Vacuum to 10,000+ psi',
  },
  {
    image: 'bonded', closed: 0.53, open: 1.375, to: '/products/bs-fkm-90', name: 'Bonded seals',
    text: 'A steel ring bonded to Viton® for high-pressure hydraulic ports.', spec: '10,000+ psi',
  },
  {
    image: 'bpv', closed: 0.74, open: 2.225, to: '/products/bpv-fkm-85', name: 'Back pressure valve seals',
    text: 'One-way pressure seals for drill string float valves and wellheads.', spec: 'Viton® (FKM) or HNBR',
  },
];

const at = (position: number) => ({ x: `${position * AXIS.x}%`, y: `${position * AXIS.y}%` });
const EASE = [0.22, 1, 0.36, 1] as const;

export function SealAssembly() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const part = PARTS[active];
  const running = playing && !reduce;

  useEffect(() => {
    if (!running || hover) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % PARTS.length), 4500);
    return () => window.clearTimeout(id);
  }, [running, hover, active]);

  return (
    <div className="mx-auto lg:mr-0 w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-[min(100%,63svh)]">
      <div className="relative aspect-square" role="img" aria-label="Exploded view of six Synat seals: hammer union seal, O-ring, back-up ring, vee packing set, bonded seal and back pressure valve seal">
        {/* The O-ring from the Synat logo, drawn behind the parts. */}
        <div className="seal-arc absolute inset-[4%]">
        <svg viewBox="0 0 500 500" className="w-full h-full -rotate-90" aria-hidden="true">
          <motion.circle
            cx="250" cy="250" r="240" fill="none" stroke="var(--color-green-soft)" strokeOpacity="0.45" strokeWidth="9" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.945 }}
            transition={{ duration: 1.8, ease: EASE }}
          />
          <motion.circle
            cx="250" cy="250" r="240" fill="none" stroke="var(--color-red)" strokeWidth="9" strokeLinecap="round"
            initial={{ pathLength: 0, pathOffset: 0.958, opacity: 0 }}
            animate={{ pathLength: 0.028, pathOffset: 0.958, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          />
        </svg>
        </div>
        {[...PARTS].reverse().map((item) => (
          <motion.img
            key={item.image}
            src={`/assets/seals/${item.image}.webp`}
            alt=""
            width={840}
            height={840}
            draggable={false}
            className={`absolute left-[26%] top-[26%] w-[48%] h-auto pointer-events-none select-none transition-[filter] duration-700 ${
              item === part ? 'brightness-110' : 'brightness-[0.8]'
            }`}
            initial={at(item.closed)}
            animate={at(item.open)}
            transition={{ duration: 1.7, delay: 0.35, ease: EASE }}
          />
        ))}
      </div>

      <div
        className="relative mt-4 lg:-mt-[14%] lg:ml-auto lg:w-[57%] lg:min-w-[16.5rem]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
      >
        <div className="min-h-[8rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={part.image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
              <Link to={part.to} viewTransition className="type-sub text-xl 2xl:text-2xl underline decoration-white/30 underline-offset-[6px] hover:decoration-white transition-colors">
                {part.name}
              </Link>
              <p className="mt-2 text-[15px] 2xl:text-base leading-snug text-white/85">{part.text}</p>
              <p className="mt-2 text-[15px] 2xl:text-base font-semibold text-green-soft tabular">{part.spec}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-1">
          {PARTS.map((item, i) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setActive(i)}
              aria-label={item.name}
              aria-pressed={i === active}
              className="group flex-1 h-10 flex items-center focus-visible:outline-white"
            >
              <span className={`block w-full h-1 rounded-full transition-colors ${i === active ? 'bg-white' : 'bg-white/25 group-hover:bg-white/60'}`} />
            </button>
          ))}
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? 'Stop changing parts' : 'Change parts automatically'}
              className="ml-2 w-10 h-10 shrink-0 rounded-full border border-white/30 inline-flex items-center justify-center hover:border-white transition-colors"
            >
              {playing ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
