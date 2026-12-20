import { BadgeCheck, ChevronRight, Download, Expand, Phone, Ruler } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Lightbox } from '../components/Lightbox';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { BRAND_ASSETS, COMPOUND_FILTERS, CONTACT_INFO } from '../data/catalog';
import { APPLICATION_AREAS } from '../data/productDetails';
import { getProduct, relatedProducts, shortTitle, viewTransitionName } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'specs', label: 'Specifications' },
  { id: 'applications', label: 'Applications' },
] as const;
type TabId = (typeof TABS)[number]['id'];

export function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProduct(productId);
  useDocumentTitle(product ? shortTitle(product) : 'Product not found');
  const [tab, setTab] = useState<TabId>('overview');
  const [zoom, setZoom] = useState(false);
  const closeZoom = useCallback(() => setZoom(false), []);

  // Leave room at the bottom of the page for the fixed mobile enquiry bar.
  useEffect(() => {
    document.body.classList.add('max-lg:pb-[4.5rem]');
    return () => document.body.classList.remove('max-lg:pb-[4.5rem]');
  }, []);

  if (!product) return <NotFoundPage message="We couldn’t find that product. It may have been renamed." />;

  const material = COMPOUND_FILTERS.find((f) => f.id === product.compound)?.label;
  const glance = [{ label: 'Material / hardness', value: product.importantSpecs[1]?.value ?? product.hardness }, ...product.technicalSpecs];
  const enquiryHref = `/enquiry?product=${product.id}`;

  return (
    <article>
      <div className="container-site pt-6 lg:pt-8">
        <nav aria-label="Breadcrumb" className="text-[14px] text-ink-soft flex flex-wrap items-center gap-1.5">
          <Link to="/" viewTransition className="hover:text-green">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link to="/products" viewTransition className="hover:text-green">Products</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink truncate max-w-[60vw]">{shortTitle(product)}</span>
        </nav>
      </div>

      <div className="container-site py-6 lg:py-10 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-28">
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group relative block w-full rounded-lg overflow-hidden bg-white border border-line"
            aria-label="Enlarge product photo"
          >
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              width={800}
              height={400}
              loading="eager"
              style={viewTransitionName(product.id)}
              className="w-full aspect-[2/1] object-cover"
              fallbackLabel={product.partCode}
            />
            <span className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-white/90 text-ink inline-flex items-center justify-center shadow opacity-80 group-hover:opacity-100 transition-opacity">
              <Expand className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
          <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-[14px] text-ink-soft">
            <li className="flex items-center gap-2.5 bg-white border border-line rounded-md px-3.5 py-3">
              <BadgeCheck className="w-4 h-4 text-green shrink-0" aria-hidden="true" /> Made in Vasai under ISO 9001:2015
            </li>
            <li className="flex items-center gap-2.5 bg-white border border-line rounded-md px-3.5 py-3">
              <Ruler className="w-4 h-4 text-green shrink-0" aria-hidden="true" /> Custom sizes and compounds on request
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[14px] text-ink-soft">
            Part code <span className="text-green font-medium tabular">{product.partCode}</span>
          </p>
          <h1 className="type-heading text-[2rem] sm:text-[2.5rem] mt-2">{product.title}</h1>
          <p className="mt-4 text-[17px] text-ink-soft">{product.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {product.areas.map((area) => (
              <Link
                key={area}
                to={`/products?area=${area}`}
                viewTransition
                className="rounded-full border border-line bg-white px-3 py-1 text-[13px] text-ink-soft hover:border-green hover:text-green transition-colors"
              >
                {APPLICATION_AREAS.find((a) => a.id === area)?.label}
              </Link>
            ))}
            {material && (
              <Link
                to={`/products?material=${product.compound}`}
                viewTransition
                className="rounded-full border border-line bg-white px-3 py-1 text-[13px] text-ink-soft hover:border-green hover:text-green transition-colors"
              >
                {material}
              </Link>
            )}
          </div>

          <dl className="mt-7 rounded-lg border border-line bg-white divide-y divide-line">
            {glance.map((row) => (
              <div key={row.label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 px-4 sm:px-5 py-3 text-[15px]">
                <dt className="text-ink-soft">{row.label}</dt>
                <dd className="text-ink font-medium tabular">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 hidden lg:flex flex-wrap gap-3">
            <Link to={enquiryHref} viewTransition className="btn btn-enquire px-6">
              Send enquiry for this product
            </Link>
            <a href={BRAND_ASSETS.cataloguePdf} download className="btn btn-outline">
              <Download className="w-4 h-4" aria-hidden="true" /> Catalogue (PDF)
            </a>
          </div>
          <p className="mt-4 text-[14px] text-ink-soft">
            Prefer to talk? Call{' '}
            <a href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`} className="text-green font-medium tabular link-underline">
              {CONTACT_INFO.phones[0]}
            </a>
            .
          </p>
        </div>
      </div>

      <section className="bg-white border-y border-line mt-4">
        <div className="container-site">
          <div role="tablist" aria-label="Product information" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`relative shrink-0 px-4 py-4 text-[16px] font-medium transition-colors ${
                  tab === t.id ? 'text-forest' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {t.label}
                {tab === t.id && (
                  <motion.span layoutId="detail-tab" className="absolute left-0 right-0 -bottom-px h-[3px] bg-green rounded-t" />
                )}
              </button>
            ))}
          </div>

          <div className="py-10 lg:py-12 min-h-[22rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                id={`panel-${tab}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {tab === 'overview' && (
                  <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16">
                    <p className="text-[18px] leading-relaxed text-ink max-w-[36rem]">{product.overview}</p>
                    <div>
                      <h2 className="type-sub text-lg mb-4">Key features</h2>
                      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                        {product.features.map((f) => (
                          <li key={f.title} className="border-l-[3px] border-green pl-4">
                            <p className="font-semibold text-ink">{f.title}</p>
                            <p className="text-[15px] text-ink-soft mt-0.5">{f.text}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === 'specs' && (
                  <div className="max-w-3xl">
                    <h2 className="sr-only">Standard specifications</h2>
                    <table className="w-full text-left text-[15px]">
                      <tbody className="divide-y divide-line">
                        {product.specs.map(([label, value]) => (
                          <tr key={label} className="align-top">
                            <th scope="row" className="py-3.5 pr-6 font-medium text-ink-soft w-[38%]">{label}</th>
                            <td className="py-3.5 text-ink tabular">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="mt-6 text-[14px] text-ink-soft">
                      Ratings depend on compound, size and system design. Tell us your operating conditions and we’ll recommend
                      the right material.
                    </p>
                  </div>
                )}

                {tab === 'applications' && (
                  <div>
                    <h2 className="sr-only">Where it is used</h2>
                    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {product.applications.map((a) => (
                        <li key={a.sector} className="rounded-lg bg-paper p-5">
                          <p className="type-sub text-[16px] text-forest">{a.sector}</p>
                          <p className="text-[15px] text-ink-soft mt-1.5">{a.uses}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-20">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="type-heading text-2xl sm:text-3xl">Related products</h2>
          <Link to="/products" viewTransition className="text-[15px] font-medium text-green link-underline shrink-0">
            All products
          </Link>
        </div>
        <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4" role="list">
          {relatedProducts(product).map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Mobile: keep the enquiry action in reach while reading. */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-line px-4 py-3 flex gap-3">
        <a
          href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`}
          className="btn btn-outline px-3.5"
          aria-label={`Call ${CONTACT_INFO.phones[0]}`}
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
        </a>
        <Link to={enquiryHref} viewTransition className="btn btn-enquire flex-1">
          Send enquiry for this product
        </Link>
      </div>

      <Lightbox image={zoom ? { src: product.image, alt: product.imageAlt, caption: shortTitle(product) } : null} onClose={closeZoom} />
    </article>
  );
}
