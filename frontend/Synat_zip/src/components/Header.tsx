import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'company-summary', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'our-products', label: 'Our Products' },
  { id: 'companies-we-supply', label: 'Companies We Supply' },
  { id: 'our-infrastructure', label: 'Our Infrastructure' },
];

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[#F7F9FC] border-b border-[#C4C6CF]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-3 lg:py-4 flex flex-nowrap items-center justify-between gap-3 lg:gap-6">
        <a
          href="#company-summary"
          onClick={() => onSelectSection('company-summary')}
          className="flex items-center gap-2.5 lg:gap-4 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#031F41]"
        >
          <ResilientImage
            src={BRAND_ASSETS.logo}
            alt="Synat Rubber Products Logo"
            className="h-9 w-9 lg:h-12 lg:w-12 object-contain rounded bg-white p-0.5 lg:p-1 border border-[#C4C6CF] shrink-0"
            loading="eager"
          />
          <div className="flex flex-col shrink-0">
            <span className="font-headline text-[13px] lg:text-[16px] leading-[18px] lg:leading-[24px] font-semibold text-[#191C1E] whitespace-nowrap">
              Synat Rubber Products
            </span>
            <span className="font-mono text-[9.5px] lg:text-[12px] leading-[13px] lg:leading-[16px] tracking-[0.1px] lg:tracking-[0.2px] font-medium text-[#44474E] whitespace-nowrap">
              Where Precision Meets Quality • Est. 1977
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-nowrap items-center gap-2.5 lg:gap-4 xl:gap-6 shrink-0"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => onSelectSection(link.id)}
                className={`font-label text-[11px] lg:text-[13px] xl:text-[14px] leading-[18px] xl:leading-[20px] tracking-[0.1px] font-semibold pb-1 border-b-2 transition-colors duration-100 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#031F41] border-[#031F41]'
                    : 'text-[#44474E] hover:text-[#191C1E] border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact-us"
            onClick={() => onSelectSection('contact-us')}
            className="inline-flex items-center justify-center px-3 lg:px-4 xl:px-5 py-1.5 lg:py-2 xl:py-2.5 bg-[#031F41] text-white rounded font-label text-[11px] lg:text-[13px] xl:text-[14px] leading-[18px] xl:leading-[20px] tracking-[0.1px] font-semibold hover:bg-[#1D3557] transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#C4C6CF] bg-white text-[#191C1E] hover:bg-[#ECEEF1] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#C4C6CF] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  onSelectSection(link.id);
                  setMobileOpen(false);
                }}
                className={`px-3 py-2.5 rounded text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#F2F4F7] text-[#031F41]'
                    : 'text-[#44474E] hover:bg-[#F7F9FC] hover:text-[#191C1E]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact-us"
            onClick={() => {
              onSelectSection('contact-us');
              setMobileOpen(false);
            }}
            className="mt-2 inline-flex items-center justify-center px-4 py-2 bg-[#031F41] text-white rounded text-sm font-semibold hover:bg-[#1D3557] transition-colors"
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
