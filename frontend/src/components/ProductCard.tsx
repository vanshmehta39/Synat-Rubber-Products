import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: ProductItem;
  onOpenDatasheet: (product: ProductItem) => void;
}

export function ProductCard({ product, onOpenDatasheet }: ProductCardProps) {
  const [importantOpen, setImportantOpen] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);

  const showDatasheetLink = product.partCode === 'OR-NBR-90' || product.partCode === 'BS-FKM-90';

  return (
    <article className="h-full bg-white border border-[#C4C6CF] rounded-md overflow-hidden flex flex-col justify-between">
      <div className="flex flex-col">
        <button
          type="button"
          onClick={() => onOpenDatasheet(product)}
          className="block w-full border-b border-[#C4C6CF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#031F41]"
          aria-label={`Open datasheet for ${product.title}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full aspect-[2/1] object-cover"
            fallbackLabel={product.partCode}
          />
        </button>

        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#9B4500]">
              {product.partCode}
            </span>
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#44474E] tabular-nums">
              {product.hardness}
            </span>
          </div>

          <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#191C1E]">
            {product.title}
          </h3>

          <p className="font-body text-[14px] leading-[22px] font-normal text-[#44474E]">
            {product.description}
          </p>

          {specsOpen && (
            <div className="mt-2 bg-[#F2F4F7] border border-[#C4C6CF] rounded p-4 flex flex-col gap-1">
              {product.technicalSpecs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-2">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#44474E]">
                    {spec.label}
                  </span>
                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#191C1E] text-right tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
              {showDatasheetLink && (
                <div className="pt-1 border-t border-[#C4C6CF] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenDatasheet(product)}
                    className="inline-flex items-center gap-1 font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#031F41] hover:underline cursor-pointer"
                  >
                    <span>Open Full Datasheet</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div>
        <footer className="px-6 py-4 bg-[#F2F4F7] border-t border-[#C4C6CF] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setImportantOpen((prev) => !prev)}
            aria-expanded={importantOpen}
            className="inline-flex items-center gap-1 px-4 py-1 bg-white text-[#191C1E] rounded border border-[#C4C6CF] font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium hover:bg-[#ECEEF1] transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            <span>{importantOpen ? 'Collapse' : 'Expand'}</span>
            {importantOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSpecsOpen((prev) => !prev)}
            aria-expanded={specsOpen}
            className="inline-flex items-center gap-1 px-4 py-1 bg-[#031F41] text-white rounded font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium hover:bg-[#1D3557] transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            <span>{specsOpen ? 'Hide Specifications' : 'Technical Specifications'}</span>
            {specsOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </footer>

        {importantOpen && (
          <div className="px-6 py-4 bg-white border-t border-[#C4C6CF] flex flex-col gap-1">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#9B4500]">
              IMPORTANT SPECIFICATIONS
            </span>
            {product.importantSpecs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-2">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-[#44474E]">
                  {spec.label}
                </span>
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#191C1E] text-right tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
