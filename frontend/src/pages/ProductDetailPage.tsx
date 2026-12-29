import { ChevronRight, Download, Phone } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AddToListButton } from '../components/AddToListButton';
import { ProductCard } from '../components/ProductCard';
import { ProductGallery } from '../components/ProductGallery';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/catalog';
import { APPLICATION_AREAS } from '../data/productDetails';
import { enquiryList, useEnquiryList } from '../lib/enquiryList';
import { getProduct, relatedProducts, shortTitle, type Product } from '../lib/products';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'uses', label: 'Where it is used' },
  { id: 'materials', label: 'Materials' },
  { id: 'technical', label: 'Technical data' },
] as const;

export function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProduct(productId);
  useDocumentTitle(product ? shortTitle(product) : 'Product not found');
  if (!product) return <NotFoundPage message="We couldn’t find that product. It may have been renamed." />;
  // The key gives each product a fresh 3D view when moving between products.
  return <ProductView key={product.id} product={product} />;
}

/** Links to the parts of the page, marking the one being read. */
function SectionNav() {
  const [current, setCurrent] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-[var(--header-h)] z-30 bg-white border-y border-line">
      <div className="container-site no-scrollbar flex gap-6 sm:gap-9 overflow-x-auto">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={current === section.id ? 'true' : undefined}
            className={`shrink-0 py-4 text-[15px] sm:text-base font-medium border-b-[3px] -mb-px transition-colors ${
              current === section.id ? 'text-forest border-green' : 'text-ink-soft border-transparent hover:text-ink'
            }`}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Section({ id, title, intro, tinted, children }: { id: string; title: string; intro?: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-[calc(var(--header-h)+3.5rem)] py-14 lg:py-20 ${tinted ? '' : 'bg-white'}`}>
      <div className="container-site">
        <h2 className="type-heading text-[1.75rem] sm:text-[2.25rem]">{title}</h2>
        {intro && <p className="mt-2 text-ink-soft text-[17px] max-w-3xl">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function DataTable({ caption, rows }: { caption: string; rows: [string, string, string?][] }) {
  const methods = rows.some((row) => row[2]);
  return (
    <table className="w-full text-left text-[15px] sm:text-base">
      <caption className="type-sub text-lg text-left mb-3">{caption}</caption>
      {methods && (
        <thead className="text-[14px] text-ink-soft border-b border-line">
          <tr>
            <th scope="col" className="py-2 pr-4 font-medium">Property</th>
            <th scope="col" className="py-2 pr-4 font-medium">Typical value</th>
            <th scope="col" className="py-2 font-medium hidden sm:table-cell">Test method</th>
          </tr>
        </thead>
      )}
      <tbody className="divide-y divide-line border-b border-line">
        {rows.map(([label, value, method]) => (
          <tr key={label} className="align-top">
            <th scope="row" className="py-3 pr-4 font-medium text-ink-soft w-[36%]">{label}</th>
            <td className="py-3 pr-4 tabular">
              {value}
              {method && <span className="sm:hidden block text-[13px] text-ink-soft">{method}</span>}
            </td>
            {methods && <td className="py-3 text-ink-soft tabular hidden sm:table-cell whitespace-nowrap">{method}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ProductView({ product }: { product: Product }) {
  const navigate = useNavigate();
  const saved = useEnquiryList().find((item) => item.id === product.id);
  const [quantity, setQuantity] = useState(saved?.quantity ?? '');
  const name = shortTitle(product);
  const phoneHref = `tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`;
  const glance = [{ label: 'Material / hardness', value: product.hardness }, ...product.technicalSpecs];
  const { materials } = product;

  // Leave room at the bottom of the page for the fixed mobile enquiry bar.
  useEffect(() => {
    document.body.classList.add('max-lg:pb-[4.5rem]');
    return () => document.body.classList.remove('max-lg:pb-[4.5rem]');
  }, []);

  const changeQuantity = (value: string) => {
    setQuantity(value);
    if (saved) enquiryList.setQuantity(product.id, value);
  };
  const enquire = () => {
    enquiryList.add(product.id, quantity.trim());
    navigate('/enquiry', { viewTransition: true });
  };

  return (
    <article>
      <div className="container-site pt-5 lg:pt-7">
        <nav aria-label="Breadcrumb" className="text-[14px] text-ink-soft flex flex-wrap items-center gap-1.5">
          <Link to="/" viewTransition className="hover:text-green">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link to="/products" viewTransition className="hover:text-green">Products</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink truncate max-w-[60vw]">{name}</span>
        </nav>
      </div>

      <div className="container-site pt-5 pb-12 lg:pt-7 lg:pb-16 grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-14 2xl:gap-20 items-start">
        <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <ProductGallery product={product} />
        </div>

        <div className="min-w-0">
          <p className="text-[15px] text-ink-soft">
            Part code <span className="text-green font-medium tabular">{product.partCode}</span>
          </p>
          <h1 className="type-heading text-[2rem] sm:text-[2.5rem] 2xl:text-[3rem] mt-2 text-balance">{product.title}</h1>
          <p className="mt-4 text-[17px] 2xl:text-lg text-ink-soft">{product.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {product.areas.map((area) => (
              <Link
                key={area}
                to={`/products?area=${area}`}
                viewTransition
                className="rounded-full border border-line bg-white px-3 py-1.5 text-[14px] text-ink-soft hover:border-green hover:text-green transition-colors"
              >
                {APPLICATION_AREAS.find((a) => a.id === area)?.label}
              </Link>
            ))}
          </div>

          <dl className="mt-7 rounded-xl border border-line bg-white divide-y divide-line">
            {glance.map((row) => (
              <div key={row.label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 px-4 sm:px-5 py-3 text-[15px] 2xl:text-base">
                <dt className="text-ink-soft">{row.label}</dt>
                <dd className="font-medium tabular">{row.value}</dd>
              </div>
            ))}
          </dl>

          <label className="mt-7 block max-w-60">
            <span className="block text-[15px] font-medium mb-1.5">Quantity (optional)</span>
            <input className="field" placeholder="e.g. 500 pcs" value={quantity} onChange={(event) => changeQuantity(event.target.value)} />
          </label>
          <div className="mt-4 hidden lg:flex flex-wrap gap-3">
            <button type="button" onClick={enquire} className="btn btn-enquire px-7">Send enquiry</button>
            <AddToListButton id={product.id} name={name} quantity={quantity.trim()} className="px-6" />
          </div>
          <p className="mt-5 text-[15px] text-ink-soft flex flex-wrap gap-x-6 gap-y-2">
            <a href={phoneHref} className="inline-flex items-center gap-2 text-green font-medium tabular">
              <Phone className="w-4 h-4" aria-hidden="true" /> {CONTACT_INFO.phones[0]}
            </a>
            <a href={BRAND_ASSETS.cataloguePdf} download className="inline-flex items-center gap-2 text-green font-medium">
              <Download className="w-4 h-4" aria-hidden="true" /> Full catalogue (PDF)
            </a>
          </p>
        </div>
      </div>

      <SectionNav />

      <Section id="overview" title="Overview">
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-16">
          <p className="text-[18px] 2xl:text-xl leading-relaxed max-w-[38rem]">{product.overview}</p>
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
            {product.features.map((feature) => (
              <li key={feature.title} className="settle">
                <p className="type-sub text-[17px]">{feature.title}</p>
                <p className="text-ink-soft mt-1">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="uses" title="Where it is used" tinted>
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
          {product.applications.map((application) => (
            <li key={application.sector} className="settle rounded-xl bg-white border border-line p-5 sm:p-6">
              <p className="type-sub text-lg text-forest">{application.sector}</p>
              <p className="text-ink-soft mt-1.5">{application.uses}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="materials"
        title="Materials"
        intro={materials.options.length > 1 ? 'Tell us the fluid, pressure and temperature, and we’ll help you choose the right compound.' : undefined}
      >
        <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-9">
          {materials.options.map((option) => (
            <li key={option.name} className="settle border-t-2 border-green pt-4">
              <h3 className="type-sub text-xl">{option.name}</h3>
              <p className="mt-2">{option.strengths}</p>
              {option.idealFor && <p className="mt-2 text-ink-soft"><span className="font-medium text-ink">Ideal for:</span> {option.idealFor}</p>}
              {option.temperature && <p className="mt-2 text-ink-soft tabular"><span className="font-medium text-ink">Temperature:</span> {option.temperature}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="technical" title="Technical data" tinted>
        <div className="grid xl:grid-cols-2 gap-6 lg:gap-8 items-start">
          <div className="rounded-xl bg-white border border-line p-5 sm:p-8">
            <DataTable caption="Specifications" rows={product.specs} />
          </div>
          {materials.performance && (
            <div className="rounded-xl bg-white border border-line p-5 sm:p-8">
              <DataTable caption={`Performance, typical for ${materials.testedAs}`} rows={materials.performance} />
            </div>
          )}
        </div>
        <p className="mt-6 text-[15px] text-ink-soft max-w-3xl">
          Typical values from the Synat product catalogue. Ratings depend on the compound, size and system design, so confirm them with us for your operating conditions.
        </p>
      </Section>

      <section className="bg-white border-t border-line py-14 lg:py-20">
        <div className="container-site">
          <div className="flex items-end justify-between gap-4 mb-7">
            <h2 className="type-heading text-[1.75rem] sm:text-[2.25rem]">Related products</h2>
            <Link to="/products" viewTransition className="font-medium text-green link-underline shrink-0">All products</Link>
          </div>
          <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4" role="list">
            {relatedProducts(product).map((related) => (
              <li key={related.id}><ProductCard product={related} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mobile: keep the enquiry actions in reach while reading. */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-line px-4 py-3 flex gap-3">
        <a href={phoneHref} className="btn btn-outline px-3.5" aria-label={`Call ${CONTACT_INFO.phones[0]}`}>
          <Phone className="w-4 h-4" aria-hidden="true" />
        </a>
        <AddToListButton id={product.id} name={name} quantity={quantity.trim()} className="flex-1" />
        <button type="button" onClick={enquire} className="btn btn-enquire flex-1">Send enquiry</button>
      </div>
    </article>
  );
}
