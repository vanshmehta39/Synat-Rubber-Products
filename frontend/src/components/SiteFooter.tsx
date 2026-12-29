import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/catalog';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-white/80">
      <div className="container-site py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-3">
            <img src={BRAND_ASSETS.logo} alt="" width={60} height={60} className="h-15 w-15 bg-white rounded p-1" />
            <span className="type-sub text-white text-xl">Synat Rubber Products</span>
          </div>
          <p className="text-[15px] leading-relaxed">
            Manufacturer of O-rings, hydraulic packings and allied synthetic rubber products for oil & gas and
            industry, in Vasai since 1977.
          </p>
          <p className="text-[13px] text-white/60">ISO 9001:2015 certified. Certificate valid {CONTACT_INFO.isoValidity}.</p>
        </div>

        <div>
          <h2 className="type-sub text-white text-[15px] mb-4">Explore</h2>
          <ul className="flex flex-col gap-2.5 text-[15px]">
            <li><Link viewTransition to="/products" className="link-underline hover:text-white">All products</Link></li>
            <li><Link viewTransition to="/#manufacturing" className="link-underline hover:text-white">Manufacturing</Link></li>
            <li><Link viewTransition to="/#about" className="link-underline hover:text-white">About us</Link></li>
            <li><Link viewTransition to="/#companies" className="link-underline hover:text-white">Companies we supply</Link></li>
            <li><Link viewTransition to="/enquiry" className="link-underline hover:text-white">Send an enquiry</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="type-sub text-white text-[15px] mb-4">Resources</h2>
          <ul className="flex flex-col gap-2.5 text-[15px]">
            <li>
              <a href={BRAND_ASSETS.cataloguePdf} download className="inline-flex items-center gap-2 link-underline hover:text-white">
                <Download className="w-4 h-4" aria-hidden="true" /> Product catalogue (PDF)
              </a>
            </li>
            <li>
              <a href={BRAND_ASSETS.isoCertificate} target="_blank" rel="noreferrer" className="link-underline hover:text-white">
                ISO 9001:2015 certificate
              </a>
            </li>
            <li>
              <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noreferrer" className="link-underline hover:text-white">
                Vishal V Mehta on LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <address className="not-italic flex flex-col gap-3 text-[15px]">
          <h2 className="type-sub text-white text-[15px] mb-1">Factory</h2>
          <a href={CONTACT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-2.5 hover:text-white">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-green-soft" aria-hidden="true" />
            <span>{CONTACT_INFO.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</span>
          </a>
          {CONTACT_INFO.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="flex gap-2.5 items-center hover:text-white tabular">
              <Phone className="w-4 h-4 shrink-0 text-green-soft" aria-hidden="true" /> {phone}
            </a>
          ))}
          <a href={`mailto:${CONTACT_INFO.email}`} className="flex gap-2.5 items-center hover:text-white break-all">
            <Mail className="w-4 h-4 shrink-0 text-green-soft" aria-hidden="true" /> {CONTACT_INFO.email}
          </a>
        </address>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site py-5 text-[13px] text-white/50 flex flex-wrap justify-between gap-2">
          <span>© {year} Synat Rubber Products. All rights reserved.</span>
          <span>Viton® and Teflon® are registered trademarks of Chemours.</span>
        </div>
      </div>
    </footer>
  );
}
