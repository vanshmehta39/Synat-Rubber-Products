import { useEffect } from 'react';
import { ArrowRight, Download, Printer, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANIES_SUPPLIED,
  CONTACT_INFO,
  INFRASTRUCTURE_UNITS,
  PRODUCTS,
  type InfrastructureItem,
  type ProductItem,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

function useEscapeKey(onClose: () => void, isOpen: boolean) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, isOpen]);
}

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
}

export function CertificateModal({ open, onClose }: CertificateModalProps) {
  useEscapeKey(onClose, open);
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="iso-modal-title"
      className="fixed inset-0 z-50 bg-[#031F41]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#C4C6CF] rounded-md max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#C4C6CF] flex items-center justify-between gap-4 bg-[#F2F4F7]">
          <div className="flex flex-col">
            <span className="font-mono text-[11px] font-medium text-[#9B4500]">
              Quality Certification
            </span>
            <h3 id="iso-modal-title" className="font-headline text-lg font-semibold text-[#191C1E]">
              ISO 9001:2015 Certificate of Registration
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-9 h-9 rounded border border-[#C4C6CF] bg-white text-[#191C1E] inline-flex items-center justify-center hover:bg-[#ECEEF1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col items-center gap-3 bg-[#F7F9FC]">
          <ResilientImage
            src={BRAND_ASSETS.isoCertificate}
            alt="Synat Rubber Products ISO 9001:2015 Certificate of Registration"
            className="w-full max-h-[65vh] object-contain rounded border border-[#C4C6CF] bg-white"
            fallbackLabel="ISO 9001:2015 Certificate"
            loading="eager"
          />
          <span className="font-mono text-xs text-[#44474E] tabular-nums">
            Validity Period: {CONTACT_INFO.isoValidity}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ProductDatasheetModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onInquire: (product: ProductItem) => void;
}

const COMPOUND_LABEL: Record<ProductItem['compound'], string> = {
  nbr: 'Nitrile / HYCAR® / HNBR',
  fkm: 'Viton® (FKM)',
  ptfe: 'PTFE / Canvas',
  other: 'PU / Natural / HDPE',
};

export function ProductDatasheetModal({
  product,
  onClose,
  onInquire,
}: ProductDatasheetModalProps) {
  useEscapeKey(onClose, Boolean(product));
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="datasheet-modal-title"
      className="fixed inset-0 z-50 bg-[#031F41]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#C4C6CF] rounded-md max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#C4C6CF] flex items-start justify-between gap-4 bg-[#F2F4F7]">
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#9B4500] font-medium">{product.partCode}</span>
              <span className="text-[#74777F]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#44474E]">{COMPOUND_LABEL[product.compound]}</span>
            </div>
            <h3
              id="datasheet-modal-title"
              className="font-headline text-xl font-semibold text-[#191C1E]"
            >
              {product.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close datasheet"
            className="w-9 h-9 rounded border border-[#C4C6CF] bg-white text-[#191C1E] inline-flex items-center justify-center hover:bg-[#ECEEF1] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                className="w-full aspect-[2/1] object-cover rounded border border-[#C4C6CF] bg-[#F2F4F7]"
                fallbackLabel={product.partCode}
                loading="eager"
              />
            </div>
            <div className="md:col-span-7 flex flex-col gap-3">
              <p className="font-body text-sm sm:text-base leading-relaxed text-[#44474E]">
                {product.description}
              </p>
              <div className="pt-3 border-t border-[#C4C6CF] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-[#44474E] font-medium">Part Code</span>
                  <span className="font-mono text-[#191C1E] font-medium">{product.partCode}</span>
                </div>
                <div>
                  <span className="block text-[#44474E] font-medium">Material / Hardness</span>
                  <span className="font-mono text-[#031F41] font-medium tabular-nums">
                    {product.hardness}
                  </span>
                </div>
                <div>
                  <span className="block text-[#44474E] font-medium">Quality System</span>
                  <span className="font-mono text-[#191C1E]">ISO 9001:2015</span>
                </div>
                <div>
                  <span className="block text-[#44474E] font-medium">Catalogue Entry</span>
                  <span className="font-mono text-[#191C1E] tabular-nums">
                    #{String(product.index).padStart(2, '0')} of {PRODUCTS.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F2F4F7] border border-[#C4C6CF] rounded-md p-4 flex flex-col gap-2.5">
              <h4 className="font-headline text-sm font-semibold text-[#191C1E]">
                Technical Specifications
              </h4>
              {product.technicalSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-3 text-xs border-b border-[#C4C6CF]/60 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="text-[#44474E] font-medium">{spec.label}</span>
                  <span className="font-mono text-[#191C1E] text-right tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-[#F7F9FC] border border-[#C4C6CF] rounded-md p-4 flex flex-col gap-2.5">
              <h4 className="font-headline text-sm font-semibold text-[#191C1E]">
                Important Baseline Data
              </h4>
              {product.importantSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-3 text-xs border-b border-[#C4C6CF]/60 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="text-[#44474E] font-medium">{spec.label}</span>
                  <span className="font-mono text-[#191C1E] text-right tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-[#C4C6CF] bg-[#F2F4F7] flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#44474E]">
            Batch-certified ASTM-compliant production · Vasai, MH
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire(product);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#031F41] text-white rounded text-sm font-semibold hover:bg-[#1D3557] transition-colors cursor-pointer"
          >
            <span>Inquire About This Product</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface CatalogueModalProps {
  open: boolean;
  onClose: () => void;
}

export function CatalogueModal({ open, onClose }: CatalogueModalProps) {
  useEscapeKey(onClose, open);
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalogue-modal-title"
      className="fixed inset-0 z-50 bg-[#031F41]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="printable-catalogue"
        className="bg-white border border-[#C4C6CF] rounded-md max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#C4C6CF] bg-[#031F41] text-white flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h3 id="catalogue-modal-title" className="font-headline text-lg font-semibold">
              Synat Rubber Products — Technical Catalogue
            </h3>
            <span className="font-mono text-xs text-[#D5E3FF]">
              ISO 9001:2015 · Est. 1977 · 22 Product Lines
            </span>
          </div>
          <div className="flex items-center gap-2 no-print">
            <a
              href={BRAND_ASSETS.cataloguePdf}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#BE5B13] text-white rounded text-xs font-semibold hover:bg-[#9B4500] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF (6.5 MB)</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-[#031F41] rounded text-xs font-semibold hover:bg-[#ECEEF1] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close catalogue"
              className="w-8 h-8 rounded bg-white/10 text-white inline-flex items-center justify-center hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-6 text-[#191C1E]">
          <div className="overflow-x-auto border border-[#C4C6CF] rounded-md">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F2F4F7] border-b border-[#C4C6CF]">
                  <th className="px-3 py-2.5 font-semibold text-[#44474E]">Code</th>
                  <th className="px-3 py-2.5 font-semibold text-[#44474E]">Product Line</th>
                  <th className="px-3 py-2.5 font-semibold text-[#44474E]">Hardness / Material</th>
                  <th className="px-3 py-2.5 font-semibold text-[#44474E]">Key Specifications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C4C6CF]">
                {PRODUCTS.map((p) => (
                  <tr key={p.id} className="align-top">
                    <td className="px-3 py-2 font-mono text-[#9B4500] whitespace-nowrap">
                      {p.partCode}
                    </td>
                    <td className="px-3 py-2 font-semibold text-[#191C1E]">{p.title}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-[#44474E] whitespace-nowrap">
                      {p.hardness}
                    </td>
                    <td className="px-3 py-2 text-[#44474E]">
                      {p.technicalSpecs.map((s) => `${s.label}: ${s.value}`).join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-[#F2F4F7] border border-[#C4C6CF] rounded p-4">
              <h4 className="font-headline text-sm font-semibold mb-2">Infrastructure ({INFRASTRUCTURE_UNITS.length} Units)</h4>
              <p className="text-[#44474E] leading-relaxed">
                {INFRASTRUCTURE_UNITS.map((u) => u.title).join(' · ')}
              </p>
            </div>
            <div className="bg-[#F2F4F7] border border-[#C4C6CF] rounded p-4">
              <h4 className="font-headline text-sm font-semibold mb-2">Companies Supplied ({COMPANIES_SUPPLIED.length})</h4>
              <p className="text-[#44474E] leading-relaxed">
                {COMPANIES_SUPPLIED.join(' · ')}
              </p>
            </div>
          </div>

          <div className="border-t border-[#C4C6CF] pt-4 text-xs text-[#44474E] flex flex-wrap justify-between gap-2">
            <span>{CONTACT_INFO.address}</span>
            <span className="font-mono">
              {CONTACT_INFO.email} · {CONTACT_INFO.phones.join(' / ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfrastructureLightboxProps {
  unit: InfrastructureItem | null;
  onClose: () => void;
}

export function InfrastructureLightbox({ unit, onClose }: InfrastructureLightboxProps) {
  useEscapeKey(onClose, Boolean(unit));
  if (!unit) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="infra-modal-title"
      className="fixed inset-0 z-50 bg-[#031F41]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#C4C6CF] rounded-md max-w-2xl w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#C4C6CF] bg-[#F2F4F7] flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-medium text-[#9B4500]">
              {unit.step}
            </span>
            <h3 id="infra-modal-title" className="font-headline text-lg font-semibold text-[#191C1E]">
              {unit.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-9 h-9 rounded border border-[#C4C6CF] bg-white text-[#191C1E] inline-flex items-center justify-center hover:bg-[#ECEEF1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#ECEEF1]">
          <ResilientImage
            src={unit.image}
            alt={unit.imageAlt}
            className="w-full max-h-[60vh] object-contain"
            fallbackLabel={unit.title}
            loading="eager"
          />
        </div>
        <div className="px-5 py-4 text-sm text-[#44474E] leading-relaxed">
          {unit.description}
        </div>
      </div>
    </div>
  );
}
