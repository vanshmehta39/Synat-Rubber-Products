import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { searchProducts, shortTitle } from '../lib/products';

/** Search button in the header. Opens with a click or the "/" key. */
export function SiteSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const results = searchProducts(query);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  useEffect(close, [location]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]');
      if (event.key !== '/' || typing || event.ctrlKey || event.metaKey || document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      open();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    close();
    navigate(query.trim() ? `/products?q=${encodeURIComponent(query.trim())}` : '/products', { viewTransition: true });
  };

  return (
    <>
      <button type="button" onClick={open} aria-label="Search products" className="inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-paper transition-colors">
        <Search className="w-5 h-5" aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Search products"
        className="search-dialog"
        onClose={() => setQuery('')}
        onClick={(event) => event.target === dialogRef.current && close()}
      >
        <form onSubmit={onSubmit} className="flex items-center gap-2 border-b border-line pl-5 pr-3">
          <Search className="w-5 h-5 text-steel shrink-0" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            enterKeyHint="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search products"
            placeholder="Name, part code, material or equipment"
            className="flex-1 min-w-0 h-16 px-2 text-[17px] outline-none bg-transparent"
          />
          <button type="button" onClick={close} aria-label="Close search" className="w-11 h-11 inline-flex items-center justify-center rounded-md hover:bg-paper">
            <X className="w-5 h-5" />
          </button>
        </form>
        <div className="overflow-y-auto max-h-[min(30rem,65svh)]" aria-live="polite">
          {!query.trim() && <p className="px-5 py-6 text-ink-soft">Try “O-ring”, “Viton”, “mud pump” or “API 6A”.</p>}
          {query.trim() && results.length === 0 && (
            <p className="px-5 py-6 text-ink-soft">
              Nothing matches “{query.trim()}”. We also mould custom parts, so{' '}
              <Link to="/enquiry" viewTransition className="font-medium text-green underline underline-offset-4">send us an enquiry</Link>.
            </p>
          )}
          <ul>
            {results.map((product) => (
              <li key={product.id}>
                <Link to={`/products/${product.id}`} viewTransition onClick={close} className="flex items-center gap-4 px-5 py-3 hover:bg-paper focus-visible:bg-paper focus-visible:-outline-offset-2">
                  <img src={product.image} alt="" width={96} height={60} className="w-20 aspect-[8/5] object-cover rounded-md shrink-0" />
                  <span className="min-w-0">
                    <span className="block type-sub text-[16px]">{shortTitle(product)}</span>
                    <span className="block text-[14px] text-ink-soft truncate">{product.partCode}, {product.hardness}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {results.length > 0 && (
            <button type="button" onClick={onSubmit} className="w-full text-left px-5 py-4 border-t border-line font-medium text-green hover:bg-paper">
              See all results for “{query.trim()}”
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
