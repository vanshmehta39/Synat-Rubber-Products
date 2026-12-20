import { INFRASTRUCTURE_UNITS, type InfrastructureItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface InfrastructureSectionProps {
  onSelectUnit: (unit: InfrastructureItem) => void;
}

export function InfrastructureSection({ onSelectUnit }: InfrastructureSectionProps) {
  return (
    <section
      id="our-infrastructure"
      className="py-16 bg-[#F2F4F7] border-b border-[#C4C6CF] scroll-mt-[80px]"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-[#191C1E]">
              Our Infrastructure
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {INFRASTRUCTURE_UNITS.map((unit) => (
            <article
              key={unit.id}
              className="h-full bg-white border-2 border-[#74777F] rounded-md overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectUnit(unit)}
                className="block w-full border-b-2 border-[#74777F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#031F41]"
                aria-label={`Inspect ${unit.title}`}
              >
                <ResilientImage
                  src={unit.image}
                  alt={unit.imageAlt}
                  className="w-full aspect-[8/5] object-cover"
                  fallbackLabel={unit.title}
                />
              </button>
              <div className="p-4 flex flex-col gap-1">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#9B4500]">
                  {unit.step}
                </span>
                <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-[#191C1E]">
                  {unit.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] font-normal text-[#44474E]">
                  {unit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
