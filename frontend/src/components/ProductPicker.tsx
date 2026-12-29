import { Check, LayoutGrid, Plus, Search, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { APPLICATION_AREAS, type ApplicationArea } from '../data/productDetails';
import { enquiryList, useEnquiryList } from '../lib/enquiryList';
import { ALL_PRODUCTS, getProduct, inArea, matchesQuery, shortTitle, type Product } from '../lib/products';

/** Shown as quick picks before anything is chosen. */
const QUICK_PICKS = ['or-nbr-90', 'hus-fkm-85', 'vp-nbr-90'];

/** A photo that switches a product on or off the enquiry list. */
function Tile({ product, chosen }: { product: Product; chosen: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={chosen}
      onClick={() => (chosen ? enquiryList.remove(product.id) : enquiryList.add(product.id))}
      className={`group relative flex flex-col w-full h-full text-left bg-white rounded-xl overflow-hidden border-2 transition-colors ${chosen ? 'border-green' : 'border-line hover:border-steel'}`}
    >
      <img src={product.image} alt="" width={320} height={200} loading="lazy" decoding="async" className="w-full aspect-[8/5] object-cover" />
      <span
        className={`absolute right-2 top-2 w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors ${chosen ? 'bg-green text-white' : 'bg-white/90 text-ink'}`}
        aria-hidden="true"
      >
        {chosen ? <Check key="on" className="w-4 h-4 pop-in" /> : <Plus className="w-4 h-4" />}
      </span>
      <span className="p-2.5 sm:p-3">
        <span className="block type-sub text-[14px] sm:text-[15px] leading-tight">{shortTitle(product)}</span>
        <span className="block text-[12px] sm:text-[13px] text-ink-soft tabular mt-1">{product.partCode}</span>
      </span>
    </button>
  );
}

export function ProductPicker() {
  const items = useEnquiryList();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState<ApplicationArea | 'all'>('all');
  const chosen = useMemo(() => new Set(items.map((item) => item.id)), [items]);
  const results = useMemo(() => ALL_PRODUCTS.filter((p) => inArea(p, area) && matchesQuery(p, query)), [area, query]);

  const open = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const onClosed = () => {
    setIsOpen(false);
    setQuery('');
    setArea('all');
  };

  return (
    <div role="group" aria-labelledby="picker-label">
      <p id="picker-label" className="text-[15px] font-medium text-ink">Choose your products</p>

      {items.length === 0 ? (
        <>
          <ul className="mt-2.5 grid grid-cols-2 md:grid-cols-4 gap-3">
            {QUICK_PICKS.map((id) => (
              <li key={id}><Tile product={getProduct(id)!} chosen={false} /></li>
            ))}
            <li>
              <button type="button" onClick={open} className="w-full h-full min-h-32 rounded-xl border-2 border-dashed border-steel/50 text-green font-semibold flex flex-col items-center justify-center gap-2 hover:border-green hover:bg-white transition-colors">
                <LayoutGrid className="w-6 h-6" aria-hidden="true" /> See all {ALL_PRODUCTS.length}
              </button>
            </li>
          </ul>
        </>
      ) : (
        <>
          <ul className="mt-3 flex flex-col gap-3">
            {items.map((item) => {
              const product = getProduct(item.id)!;
              const name = shortTitle(product);
              return (
                <li key={item.id} className="fade-in relative rounded-xl border border-line bg-white overflow-hidden grid grid-cols-[7.5rem_1fr] sm:grid-cols-[11rem_1fr]">
                  <img src={product.image} alt={product.imageAlt} className="w-full h-full min-h-28 object-cover" />
                  <div className="p-3 sm:p-4 pr-12 sm:pr-14 flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-3">
                    <div className="min-w-0 flex-1">
                      <Link to={`/products/${product.id}`} viewTransition className="type-sub text-[16px] sm:text-[17px] hover:text-green">{name}</Link>
                      <p className="text-[13px] sm:text-[14px] text-ink-soft tabular mt-0.5">{product.partCode}, {product.hardness}</p>
                    </div>
                    <input
                      className="field sm:max-w-40"
                      aria-label={`Quantity of ${name}`}
                      placeholder="Quantity"
                      value={item.quantity}
                      onChange={(event) => enquiryList.setQuantity(item.id, event.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => enquiryList.remove(item.id)}
                    aria-label={`Remove ${name}`}
                    className="absolute right-1.5 top-1.5 sm:top-1/2 sm:-translate-y-1/2 sm:right-2.5 w-10 h-10 inline-flex items-center justify-center rounded-md text-ink-soft hover:text-red hover:bg-paper transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={open} className="btn btn-outline mt-3">
            <Plus className="w-4 h-4" aria-hidden="true" /> Add more products
          </button>
        </>
      )}

      <dialog ref={dialogRef} aria-label="Choose products" className="picker-dialog" onClose={onClosed} onClick={(event) => event.target === dialogRef.current && close()}>
        {isOpen && (
          <div className="flex flex-col h-full">
            <div className="px-4 sm:px-6 pt-4 sm:pt-5 border-b border-line">
              <div className="flex items-center justify-between gap-4">
                <h2 className="type-sub text-xl">Choose products</h2>
                <button type="button" onClick={close} aria-label="Close" className="w-11 h-11 -mr-2 inline-flex items-center justify-center rounded-md hover:bg-paper">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <label className="relative block mt-2">
                <span className="sr-only">Search products</span>
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-steel" aria-hidden="true" />
                <input
                  type="search"
                  className="field pl-10"
                  placeholder="Name, part code, material or equipment"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  // Enter must not send the enquiry form around this dialog.
                  onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
                />
              </label>
              <div className="no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 py-3 flex gap-2 overflow-x-auto">
                {[{ id: 'all' as const, label: 'All' }, ...APPLICATION_AREAS].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={area === option.id}
                    onClick={() => setArea(option.id)}
                    className={`shrink-0 h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${area === option.id ? 'bg-forest text-white' : 'bg-paper text-ink hover:bg-line'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto bg-paper p-4 sm:p-6">
              {results.length > 0 ? (
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {results.map((product) => (
                    <li key={product.id}><Tile product={product} chosen={chosen.has(product.id)} /></li>
                  ))}
                </ul>
              ) : (
                <p className="py-10 text-center text-ink-soft">No product matches. Close this and choose “A new custom-made part” instead.</p>
              )}
            </div>
            <div className="px-4 sm:px-6 py-3 border-t border-line flex items-center justify-between gap-4">
              <p className="text-[15px] text-ink-soft" aria-live="polite">{items.length === 0 ? 'None selected yet' : `${items.length} selected`}</p>
              <button type="button" onClick={close} className="btn btn-primary px-8">Done</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
