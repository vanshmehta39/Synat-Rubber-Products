import { useDocumentTitle } from '../lib/useDocumentTitle';
import { About } from '../sections/About';
import { Clients } from '../sections/Clients';
import { EnquiryBand } from '../sections/EnquiryBand';
import { Hero } from '../sections/Hero';
import { Manufacturing } from '../sections/Manufacturing';
import { ProductFinder } from '../sections/ProductFinder';

export function HomePage() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <ProductFinder />
      <Manufacturing />
      <About />
      <Clients />
      <EnquiryBand />
    </>
  );
}
