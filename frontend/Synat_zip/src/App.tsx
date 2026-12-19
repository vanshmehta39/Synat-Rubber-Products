/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CompaniesSection } from './components/CompaniesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InfrastructureSection } from './components/InfrastructureSection';
import {
  CatalogueModal,
  CertificateModal,
  InfrastructureLightbox,
  ProductDatasheetModal,
} from './components/Modals';
import { ProductsSection } from './components/ProductsSection';
import type { InfrastructureItem, ProductItem } from './data/catalog';

const SECTION_IDS = [
  'company-summary',
  'about',
  'our-products',
  'companies-we-supply',
  'our-infrastructure',
  'contact-us',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('company-summary');
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [selectedDatasheet, setSelectedDatasheet] = useState<ProductItem | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<InfrastructureItem | null>(null);
  const [inquiryProduct, setInquiryProduct] = useState<string | null>(null);
  const navLockRef = useRef<number | null>(null);

  const computeActiveSection = useCallback(() => {
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 80;
    const triggerY = headerHeight + 48;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
      return;
    }

    let current = SECTION_IDS[0];
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerY) {
        current = id;
      } else {
        break;
      }
    }
    setActiveSection(current);
  }, []);

  const handleSelectSection = useCallback((id: string) => {
    setActiveSection(id);
    if (navLockRef.current !== null) {
      window.clearTimeout(navLockRef.current);
    }
    navLockRef.current = window.setTimeout(() => {
      navLockRef.current = null;
      computeActiveSection();
    }, 900);
  }, [computeActiveSection]);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (navLockRef.current !== null) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveSection();
      });
    };

    const releaseLock = () => {
      if (navLockRef.current !== null) {
        window.clearTimeout(navLockRef.current);
        navLockRef.current = null;
      }
    };

    const onHashChange = () => {
      const hashId = window.location.hash.replace('#', '');
      if (SECTION_IDS.includes(hashId)) {
        handleSelectSection(hashId);
      }
    };

    const initialHash = window.location.hash.replace('#', '');
    if (SECTION_IDS.includes(initialHash)) {
      setActiveSection(initialHash);
    } else {
      computeActiveSection();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchstart', releaseLock, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (navLockRef.current !== null) window.clearTimeout(navLockRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [computeActiveSection, handleSelectSection]);

  const handleInquireProduct = (product: ProductItem) => {
    setInquiryProduct(product.title);
    handleSelectSection('contact-us');
    document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#191C1E]">
      <Header activeSection={activeSection} onSelectSection={handleSelectSection} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection onOpenCertificate={() => setCertificateOpen(true)} />
        <ProductsSection
          onOpenDatasheet={setSelectedDatasheet}
          onOpenCatalogue={() => setCatalogueOpen(true)}
        />
        <CompaniesSection />
        <InfrastructureSection onSelectUnit={setSelectedUnit} />
        <ContactSection
          selectedProductTitle={inquiryProduct}
          onClearSelectedProduct={() => setInquiryProduct(null)}
        />
      </main>

      <Footer />

      <CertificateModal open={certificateOpen} onClose={() => setCertificateOpen(false)} />
      <ProductDatasheetModal
        product={selectedDatasheet}
        onClose={() => setSelectedDatasheet(null)}
        onInquire={handleInquireProduct}
      />
      <CatalogueModal open={catalogueOpen} onClose={() => setCatalogueOpen(false)} />
      <InfrastructureLightbox unit={selectedUnit} onClose={() => setSelectedUnit(null)} />
    </div>
  );
}
