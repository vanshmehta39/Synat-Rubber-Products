import { Link } from 'react-router-dom';
import { shortTitle, viewTransitionName, type Product } from '../lib/products';
import { ResilientImage } from './ResilientImage';

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Link
      to={`/products/${product.id}`}
      viewTransition
      className="group flex flex-col h-full bg-white rounded-lg border border-line overflow-hidden transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-green/50 hover:shadow-[0_18px_40px_-24px_rgb(15_44_34/0.45)] hover:-translate-y-0.5"
    >
      <div className="relative overflow-hidden bg-paper">
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={400}
          loading={eager ? 'eager' : 'lazy'}
          style={viewTransitionName(product.id)}
          className="w-full aspect-[2/1] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fallbackLabel={product.partCode}
        />
      </div>
      <div className="flex flex-col gap-1 sm:gap-1.5 p-3 sm:p-5 flex-1">
        <span className="text-[12px] sm:text-[13px] text-green font-medium tabular">{product.partCode}</span>
        <h3 className="type-sub text-[15px] sm:text-[17px] text-ink group-hover:text-green transition-colors">{shortTitle(product)}</h3>
        <p className="hidden sm:block text-[14px] leading-snug text-ink-soft line-clamp-2">{product.description}</p>
        <p className="mt-auto pt-2 sm:pt-3 text-[12px] sm:text-[13px] text-ink-soft tabular">{product.hardness}</p>
      </div>
    </Link>
  );
}
