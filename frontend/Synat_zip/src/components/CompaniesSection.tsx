import { COMPANIES_SUPPLIED } from '../data/catalog';

export function CompaniesSection() {
  return (
    <section
      id="companies-we-supply"
      className="py-16 bg-[#F7F9FC] border-b border-[#C4C6CF] scroll-mt-[80px]"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-[#191C1E]">
            Companies We Supply
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {COMPANIES_SUPPLIED.map((company) => (
            <div
              key={company}
              className="h-full bg-white border-2 border-[#74777F] rounded-md px-6 py-4 flex items-center"
            >
              <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#191C1E]">
                {company}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
