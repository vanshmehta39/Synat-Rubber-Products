import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { COMPOUND_FILTERS, type CompoundCategory } from '../data/catalog';
import { APPLICATION_AREAS, type ApplicationArea } from '../data/productDetails';
import { ALL_PRODUCTS, matchesQuery, shortTitle } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';

type Material = Exclude<CompoundCategory, 'all'>;
type Sort = 'catalogue' | 'name';

const list = (value: string | null) => (value ? value.split(',').filter(Boolean) : []);

export function ProductsPage() {
  useDocumentTitle('Products');
  const [params, setParams] = useSearchParams();
  const [sheetOpen, setSheetOpen] = useState(false);

  const query = params.get('q') ?? '';
  const areas = list(params.get('area')) as ApplicationArea[];
  const materials = list(params.get('material')) as Material[];
  const sort = (params.get('sort') as Sort) ?? 'catalogue';

  const update = (key: string, value: string | string[], animate = true) => {
    const next = new URLSearchParams(params);
    const str = Array.isArray(value) ? value.join(',') : value;
    if (str) next.set(key, str);
    else next.delete(key);
    // The browser slides the photos to their new places by itself.
    setParams(next, { replace: true, preventScrollReset: true, viewTransition: animate });
  };
  const toggle = <T extends string>(key: string, current: T[], id: T) =>
    update(key, current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  const clearAll = () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true, viewTransition: true });
  const clearFilters = () => {
    const next = new URLSearchParams(params);
    next.delete('area');
    next.delete('material');
    setParams(next, { replace: true, preventScrollReset: true, viewTransition: true });
  };

  const results = useMemo(() => {
    const filtered = ALL_PRODUCTS.filter(
      (p) =>
        (areas.length === 0 || p.areas.some((a) => areas.includes(a))) &&
        (materials.length === 0 || materials.includes(p.compound)) &&
        matchesQuery(p, query),
    );
    return sort === 'name'
      ? [...filtered].sort((a, b) => shortTitle(a).replace(/[‘’]/g, '').localeCompare(shortTitle(b).replace(/[‘’]/g, '')))
      : filtered;
  }, [areas, materials, query, sort]);

  const activeCount = areas.length + materials.length;

  // Fetch the product page's code while the visitor is still browsing.
  useEffect(() => {
    const id = window.setTimeout(() => {
      void import('./ProductDetailPage');
      void import('../components/ModelViewer');
    }, 1200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sheetOpen]);

  const countFor = (predicate: (p: (typeof ALL_PRODUCTS)[number]) => boolean) => ALL_PRODUCTS.filter(predicate).length;

  const filters = (
    <div className="flex flex-col gap-8">
      <fieldset>
        <legend className="type-sub text-[15px] mb-3">Application</legend>
        <ul className="flex flex-col gap-1">
          {APPLICATION_AREAS.map((area) => (
            <li key={area.id}>
              <label className="flex items-center gap-3 py-1.5 cursor-pointer text-[15px] text-ink-soft hover:text-ink">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-[var(--color-green)]"
                  checked={areas.includes(area.id)}
                  onChange={() => toggle('area', areas, area.id)}
                />
                <span className="flex-1">{area.label}</span>
                <span className="text-[13px] tabular text-steel">{countFor((p) => p.areas.includes(area.id))}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset>
        <legend className="type-sub text-[15px] mb-3">Material</legend>
        <ul className="flex flex-col gap-1">
          {COMPOUND_FILTERS.map((mat) => (
            <li key={mat.id}>
              <label className="flex items-center gap-3 py-1.5 cursor-pointer text-[15px] text-ink-soft hover:text-ink">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-[var(--color-green)]"
                  checked={materials.includes(mat.id)}
                  onChange={() => toggle('material', materials, mat.id)}
                />
                <span className="flex-1">{mat.label}</span>
                <span className="text-[13px] tabular text-steel">{countFor((p) => p.compound === mat.id)}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      {activeCount > 0 && (
        <button type="button" onClick={clearFilters} className="self-start text-[15px] font-medium text-green link-underline">
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className="bg-white border-b border-line">
        <div className="container-site py-8 lg:py-10">
          <nav aria-label="Breadcrumb" className="text-[14px] text-ink-soft flex items-center gap-1.5">
            <Link to="/" viewTransition className="hover:text-green">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span aria-current="page" className="text-ink">Products</span>
          </nav>
          <h1 className="type-heading section-title mt-3">Products</h1>
          <p className="mt-2 text-ink-soft text-[17px] max-w-2xl">
            22 product lines of seals, packings and moulded rubber parts. Open any product to turn it in 3D, see where it is used and read its technical data.
          </p>
        </div>
      </div>

      <div className="container-site py-8 lg:py-10 grid lg:grid-cols-[15rem_1fr] gap-10">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-32">{filters}</div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-steel" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => update('q', e.target.value, false)}
                placeholder="Search by name, part code, standard or equipment"
                className="field pl-10"
              />
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="lg:hidden btn btn-outline flex-1 sm:flex-none"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" /> Filters
                {activeCount > 0 && <span className="ml-1 rounded-full bg-green text-white text-[12px] px-2 py-0.5 tabular">{activeCount}</span>}
              </button>
              <label className="flex-1 sm:flex-none">
                <span className="sr-only">Sort products</span>
                <select value={sort} onChange={(e) => update('sort', e.target.value === 'catalogue' ? '' : e.target.value)} className="field pr-8">
                  <option value="catalogue">Catalogue order</option>
                  <option value="name">Name, A to Z</option>
                </select>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-6 min-h-8">
            <p className="text-[15px] text-ink-soft mr-2" aria-live="polite">
              {results.length} {results.length === 1 ? 'product' : 'products'}
            </p>
            {[...areas.map((a) => ({ key: 'area', id: a, label: APPLICATION_AREAS.find((x) => x.id === a)?.label, cur: areas as string[] })),
              ...materials.map((m) => ({ key: 'material', id: m, label: COMPOUND_FILTERS.find((x) => x.id === m)?.label, cur: materials as string[] }))].map((chip) => (
              <button
                key={chip.key + chip.id}
                type="button"
                onClick={() => toggle(chip.key, chip.cur, chip.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-green/10 text-forest text-[13px] font-medium pl-3 pr-2 py-1 hover:bg-green/20"
                aria-label={`Remove filter: ${chip.label}`}
              >
                {chip.label} <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>

          {results.length > 0 ? (
            <ul className="grid gap-3 sm:gap-5 grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" role="list">
              {results.map((product, i) => (
                <li key={product.id}>
                  <ProductCard product={product} eager={i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-lg border border-dashed border-line bg-white p-10 text-center">
              <p className="type-sub text-lg">No products match these filters</p>
              <p className="text-ink-soft mt-2 max-w-md mx-auto">
                Try fewer filters or a different search. We also mould custom parts, so if you can’t find it, send us an enquiry.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clearAll} className="btn btn-outline">Clear search and filters</button>
                <Link to="/enquiry?need=custom" viewTransition className="btn btn-enquire">Ask for a custom part</Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            key="sheet"
            className="lg:hidden fixed inset-0 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-forest-deep/50" onClick={() => setSheetOpen(false)} aria-hidden="true" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] bg-white rounded-t-2xl flex flex-col"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                <h2 className="type-sub text-lg">Filters</h2>
                <button type="button" onClick={() => setSheetOpen(false)} aria-label="Close filters" className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-paper">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-6">{filters}</div>
              <div className="px-5 py-4 border-t border-line">
                <button type="button" onClick={() => setSheetOpen(false)} className="btn btn-primary w-full">
                  Show {results.length} {results.length === 1 ? 'product' : 'products'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
