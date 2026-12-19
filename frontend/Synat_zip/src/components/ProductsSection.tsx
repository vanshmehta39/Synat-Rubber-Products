import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  COMPOUND_FILTERS,
  PRODUCTS,
  type CompoundCategory,
  type ProductItem,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

interface ProductsSectionProps {
  onOpenDatasheet: (product: ProductItem) => void;
  onOpenCatalogue: () => void;
}

export function ProductsSection({
  onOpenDatasheet,
  onOpenCatalogue,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CompoundCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCompound = activeFilter === 'all' || product.compound === activeFilter;
      if (!matchesCompound) return false;
      if (!q) return true;
      const haystack = [
        product.title,
        product.partCode,
        product.hardness,
        product.description,
        product.searchTerms,
        ...product.technicalSpecs.map((s) => `${s.label} ${s.value}`),
        ...product.importantSpecs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const resetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="our-products"
      className="py-16 bg-[#F2F4F7] border-b border-[#C4C6CF] scroll-mt-[80px]"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-headline text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-0.4px] font-semibold text-[#191C1E] whitespace-nowrap">
            Our Products
          </h2>

          <button
            type="button"
            onClick={onOpenCatalogue}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white text-[#031F41] rounded border border-[#031F41] font-label text-[13px] lg:text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-100 hover:bg-[#ECEEF1] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M4 6v14a2 2 0 0 0 2 2h12" />
              <path d="M10 13h4" />
              <path d="M10 10h2" />
            </svg>
            <span>Full Catalogue (PDF)</span>
          </button>
        </div>

        {/* Compound Filter Chips & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4">
          <div
            className="flex flex-wrap lg:flex-nowrap items-center gap-2 min-w-0"
            role="group"
            aria-label="Filter products by elastomer compound"
          >
            {COMPOUND_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              const label =
                filter.id === 'all' ? `${filter.label} (${PRODUCTS.length})` : filter.label;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center px-3 xl:px-4 py-1.5 rounded-full border font-label text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#031F41] text-white border-[#031F41]'
                      : 'bg-white text-[#191C1E] border-[#C4C6CF] hover:bg-[#ECEEF1]'
                  }`}
                >
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#C4C6CF] rounded-md px-3 py-1.5 flex items-center gap-2 w-full lg:w-64 xl:w-80 shrink-0 focus-within:border-[#031F41]">
            <Search className="w-4 h-4 text-[#44474E] shrink-0" aria-hidden="true" />
            <label htmlFor="spec-search" className="sr-only">
              Search by product, compound, or standard
            </label>
            <input
              id="spec-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 22 products, PSI, API/ISO..."
              className="w-full min-w-0 border-0 bg-transparent py-0.5 font-body text-[13px] xl:text-[14px] leading-[22px] text-[#191C1E] placeholder:text-[#44474E] focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        {/* All 22 Catalogue Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDatasheet={onOpenDatasheet}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#C4C6CF] rounded-md p-10 text-center flex flex-col items-center gap-3">
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#191C1E]">
              No matching products found
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-[#44474E] max-w-md">
              No products matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or selecting
              All Products (22).
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-1 inline-flex items-center gap-2 px-4 py-2 bg-[#031F41] text-white rounded text-[14px] font-semibold hover:bg-[#1D3557] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
