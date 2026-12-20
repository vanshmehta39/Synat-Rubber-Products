import { BadgeCheck, UserRound } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO, QUALITY_PILLARS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenCertificate: () => void;
}

export function AboutSection({ onOpenCertificate }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-16 bg-[#F7F9FC] border-b border-[#C4C6CF] scroll-mt-[80px]"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-[#191C1E]">
            About Synat Rubber Products
          </h2>
          <p className="font-body text-[20px] leading-[28px] font-normal text-[#44474E] text-pretty max-w-5xl">
            Founded in 1977 and serving the Oil &amp; Gas industry for over 50 years, Synat Rubber
            Products is an ISO 9001:2015 certified manufacturer in Vasai, Maharashtra. We
            don&apos;t just manufacture rubber components—we engineer sealing solutions built for
            pressure, wear, and reliability.
          </p>
        </div>

        {/* Leadership: Founder & Current Management (Above the 4 Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#F2F4F7] border-2 border-[#74777F] rounded-md p-6 flex flex-col sm:flex-row gap-6 items-center">
            {BRAND_ASSETS.founderPhoto ? (
              <ResilientImage
                src={BRAND_ASSETS.founderPhoto}
                alt="Late Shri Virendrakumar V Mehta, Founder of Synat Rubber Products"
                className="w-36 h-44 shrink-0 object-cover object-top rounded-md border-2 border-[#74777F] bg-white"
                fallbackLabel="Founder Portrait"
              />
            ) : (
              <div className="w-36 h-44 shrink-0 bg-white border-2 border-dashed border-[#74777F] rounded-md flex flex-col items-center justify-center gap-1 p-2 text-center">
                <UserRound className="w-8 h-8 text-[#44474E]" aria-hidden="true" />
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#44474E]">
                  Founder Portrait
                </span>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[14px] leading-[20px] font-semibold text-[#9B4500]">
                OUR FOUNDER • EST. 1977
              </span>
              <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.2px] font-semibold text-[#191C1E]">
                Late Shri Virendrakumar V Mehta
              </h3>
              <p className="font-body text-[20px] leading-[28px] font-normal text-[#44474E] text-pretty">
                Established Synat Rubber Products in 1977 with a commitment to precision
                compounding, dependable tolerances, and lasting customer trust.
              </p>
            </div>
          </div>

          <div className="bg-[#F2F4F7] border-2 border-[#74777F] rounded-md p-6 flex flex-col sm:flex-row gap-6 items-center">
            <ResilientImage
              src={BRAND_ASSETS.leadershipPhoto}
              alt="Vishal V Mehta, Proprietor of Synat Rubber Products"
              className="w-36 h-44 shrink-0 object-cover object-top rounded-md border-2 border-[#74777F] bg-white"
              fallbackLabel="Vishal V Mehta"
            />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[14px] leading-[20px] font-semibold text-[#9B4500]">
                CURRENT LEADERSHIP
              </span>
              <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.2px] font-semibold text-[#191C1E]">
                Proprietor : Vishal V Mehta
              </h3>
              <p className="font-body text-[20px] leading-[28px] font-normal text-[#44474E] text-pretty">
                Leading Synat Rubber Products from 25+ years.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUALITY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                className="bg-white border-2 border-[#74777F] rounded-md p-6 flex flex-col justify-center gap-2"
              >
                <span className="font-mono text-[14px] leading-[20px] font-semibold text-[#9B4500]">
                  {idx + 1} • {pillar.kicker.toUpperCase()}
                </span>
                <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#191C1E]">
                  {pillar.title}
                </h3>
                <p className="font-body text-[16px] leading-[26px] font-normal text-[#44474E] text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Integrated ISO 9001:2015 Certificate Card with Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-[#F2F4F7] border-2 border-[#031F41] rounded-md p-6 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col">
                  <span className="font-mono text-[14px] leading-[20px] font-semibold text-[#9B4500]">
                    QUALITY CERTIFICATION
                  </span>
                  <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#191C1E]">
                    ISO 9001:2015 Certified
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCertificate}
                className="block w-full bg-white border border-[#C4C6CF] rounded p-2 hover:border-[#031F41] transition-colors duration-100 cursor-pointer"
                aria-label="Enlarge ISO 9001:2015 Certificate"
              >
                <ResilientImage
                  src={BRAND_ASSETS.isoCertificate}
                  alt="Synat Rubber Products ISO 9001:2015 Certificate of Registration"
                  className="w-full h-72 object-contain rounded"
                  fallbackLabel="ISO 9001:2015 Certificate"
                />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#C4C6CF]">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#44474E] tabular-nums">
                  Valid: {CONTACT_INFO.isoValidity}
                </span>
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="inline-flex items-center gap-1 px-4 py-1 bg-[#031F41] text-white rounded font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium hover:bg-[#1D3557] transition-colors duration-100 cursor-pointer"
                >
                  <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
