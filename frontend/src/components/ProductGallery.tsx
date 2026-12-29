import { Box, Expand } from 'lucide-react';
import { lazy, Suspense, useCallback, useState } from 'react';
import { shortTitle, viewTransitionName, type Product } from '../lib/products';
import { Lightbox } from './Lightbox';
import { ResilientImage } from './ResilientImage';

// The 3D code is fetched only when a product page is opened.
const ModelViewer = lazy(() => import('./ModelViewer'));

const canDraw3d = () => typeof WebGL2RenderingContext !== 'undefined';

export function ProductGallery({ product }: { product: Product }) {
  const [has3d, setHas3d] = useState(canDraw3d);
  const [view, setView] = useState<'model' | 'photo'>(has3d ? 'model' : 'photo');
  const [zoom, setZoom] = useState(false);
  const name = shortTitle(product);

  const onUnavailable = useCallback(() => {
    setHas3d(false);
    setView('photo');
  }, []);
  const closeZoom = useCallback(() => setZoom(false), []);

  const thumb = (active: boolean) =>
    `relative shrink-0 w-20 sm:w-28 aspect-[8/5] rounded-lg overflow-hidden border-2 transition-colors ${active ? 'border-green' : 'border-line hover:border-steel'}`;

  return (
    <div>
      <div className="relative w-full aspect-square sm:aspect-[4/3] max-h-[72svh] rounded-xl overflow-hidden border border-line model-stage" style={viewTransitionName(product.id)}>
        {view === 'model' ? (
          <Suspense fallback={<p className="absolute inset-0 grid place-items-center text-ink-soft">Loading 3D model…</p>}>
            <ModelViewer id={product.id} name={name} onUnavailable={onUnavailable} />
          </Suspense>
        ) : (
          <button type="button" onClick={() => setZoom(true)} aria-label="Enlarge photo" className="group absolute inset-0 fade-in">
            <ResilientImage src={product.image} alt={product.imageAlt} loading="eager" className="w-full h-full object-cover" fallbackLabel={product.partCode} />
            <span className="absolute right-3 bottom-3 w-10 h-10 rounded-full bg-white/90 text-ink inline-flex items-center justify-center">
              <Expand className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      {has3d && (
        <div className="mt-3 flex items-center gap-3">
          <button type="button" aria-pressed={view === 'model'} onClick={() => setView('model')} className={`${thumb(view === 'model')} model-stage`}>
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 text-[12px] sm:text-[13px] font-medium text-forest">
              <Box className="w-6 h-6" aria-hidden="true" /> 3D model
            </span>
          </button>
          <button type="button" aria-pressed={view === 'photo'} aria-label="Photo" onClick={() => setView('photo')} className={thumb(view === 'photo')}>
            <img src={product.image} alt="" className="w-full h-full object-cover" />
          </button>
          <p className="text-[13px] leading-snug text-ink-soft max-w-60">The model shows the typical shape. Final size and profile follow your drawing or standard.</p>
        </div>
      )}
      <Lightbox image={zoom ? { src: product.image, alt: product.imageAlt, caption: name } : null} onClose={closeZoom} />
    </div>
  );
}
