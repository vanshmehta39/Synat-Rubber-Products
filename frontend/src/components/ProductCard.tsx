import { Box } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shortTitle, viewTransitionName, type Product } from '../lib/products';
import { AddToListButton } from './AddToListButton';
import { ResilientImage } from './ResilientImage';

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const name = shortTitle(product);
  const rating = product.technicalSpecs[0];
  return (
    <article className="group relative flex flex-col h-full bg-white rounded-xl border border-line overflow-hidden transition-[border-color,box-shadow] duration-300 ease-out hover:border-green/50 hover:shadow-[0_18px_40px_-24px_rgb(15_44_34/0.45)]">
      <div className="relative overflow-hidden bg-paper">
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={400}
          loading={eager ? 'eager' : 'lazy'}
          style={viewTransitionName(product.id)}
          className="w-full aspect-[8/5] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fallbackLabel={product.partCode}
        />
        <span className="absolute left-2 top-2 sm:left-3 sm:top-3 inline-flex items-center gap-1 rounded-md bg-white/90 text-forest text-[12px] font-semibold px-2 py-1">
          <Box className="w-3.5 h-3.5" aria-hidden="true" /> 3D
        </span>
      </div>
      <div className="flex flex-col gap-1 sm:gap-1.5 p-3 sm:p-5 flex-1">
        <span className="text-[12px] sm:text-[13px] text-green font-medium tabular">{product.partCode}</span>
        <h3 className="type-sub text-[15px] sm:text-[17px] text-ink group-hover:text-green transition-colors">
          {/* The link covers the whole card; the button below sits above it. */}
          <Link to={`/products/${product.id}`} viewTransition className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-green">
            {name}
          </Link>
        </h3>
        <p className="hidden sm:block text-[14px] leading-snug text-ink-soft line-clamp-2">{product.description}</p>
        <dl className="mt-auto pt-2 sm:pt-3 text-[12px] sm:text-[13px] text-ink-soft tabular">
          <dt className="sr-only">Material or hardness</dt>
          <dd>{product.hardness}</dd>
          <dt className="hidden sm:inline">{rating.label}: </dt>
          <dd className="hidden sm:inline text-ink font-medium">{rating.value}</dd>
        </dl>
        <AddToListButton id={product.id} name={name} className="relative z-10 mt-2 sm:mt-3 w-full btn-sm" />
      </div>
    </article>
  );
}
