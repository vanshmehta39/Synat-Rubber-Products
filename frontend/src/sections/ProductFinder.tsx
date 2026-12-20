import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { APPLICATION_AREAS, type ApplicationArea } from '../data/productDetails';
import { ALL_PRODUCTS, inArea } from '../lib/products';

type Tab = ApplicationArea | 'all';
const TABS: { id: Tab; label: string }[] = [{ id: 'all', label: 'All' }, ...APPLICATION_AREAS];

export function ProductFinder() {
  const [tab, setTab] = useState<Tab>('all');
  const items = useMemo(() => ALL_PRODUCTS.filter((p) => inArea(p, tab)).slice(0, 8), [tab]);
  const total = useMemo(() => ALL_PRODUCTS.filter((p) => inArea(p, tab)).length, [tab]);
  const viewAll = tab === 'all' ? '/products' : `/products?area=${tab}`;

  return (
    <section id="products" className="py-20 lg:py-28 scroll-mt-20">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="type-heading text-3xl sm:text-[2.5rem]">Find the right seal</h2>
            <p className="mt-3 text-ink-soft text-[17px]">
              Pick where the part will work. Every product page lists materials, pressure and temperature ratings, sizes
              and the equipment it fits.
            </p>
          </div>
          <Link to={viewAll} viewTransition className="btn btn-outline self-start lg:self-auto">
            View all {total} {tab === 'all' ? 'products' : 'in this area'}
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter by application"
          className="no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 flex gap-1 overflow-x-auto border-b border-line mb-8"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative shrink-0 px-3.5 py-3 text-[15px] font-medium transition-colors ${
                tab === t.id ? 'text-forest' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {t.label}
              {tab === t.id && (
                <motion.span
                  layoutId="finder-tab"
                  className="absolute left-0 right-0 -bottom-px h-[3px] bg-green rounded-t"
                  transition={{ type: 'spring', stiffness: 480, damping: 38 }}
                />
              )}
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4" role="list">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((product) => (
              <motion.li
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={product} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
