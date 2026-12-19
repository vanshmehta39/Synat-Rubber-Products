import { BRAND_ASSETS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="company-summary"
      className="relative overflow-hidden bg-[#031F41] text-white border-b border-[#C4C6CF] min-h-[480px] lg:min-h-[560px] flex items-center scroll-mt-[80px]"
    >
      <ResilientImage
        src={BRAND_ASSETS.heroBackdrop}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#031F41] via-[#031F41]/85 to-[#031F41]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 py-24 lg:py-36">
        <div className="max-w-2xl border-l-4 border-white pl-6 flex flex-col gap-6">
          <span className="font-mono text-[14px] leading-[20px] font-semibold text-[#D5E3FF] uppercase">
            Engineering Excellence • Est. 1977 • ISO 9001:2015
          </span>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-0.75px] font-bold text-white uppercase text-balance">
            Precision Elastomers &amp; Sealing Solutions
          </h1>

          <p className="font-body text-[16px] leading-[26px] font-normal text-[#D5E3FF] max-w-prose text-pretty">
            Synat Rubber Products manufactures Oil Seals, ‘O’-Rings, Bonded Seals, and Hydraulic
            Packings in Vasai, Maharashtra—serving OEMs and Oil &amp; Gas operators for 50 years
            with batch-certified, ASTM-compliant components.
          </p>
        </div>
      </div>
    </section>
  );
}
