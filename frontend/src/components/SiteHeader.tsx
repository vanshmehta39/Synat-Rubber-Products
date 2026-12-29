import { ClipboardList, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND_ASSETS } from '../data/catalog';
import { useEnquiryList } from '../lib/enquiryList';
import { SiteSearch } from './SiteSearch';

const NAV = [
  { to: '/products', label: 'Products' },
  { to: '/#manufacturing', label: 'Manufacturing' },
  { to: '/#about', label: 'About' },
  { to: '/#companies', label: 'Companies we supply' },
  { to: '/enquiry', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const listed = useEnquiryList().length;

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) =>
    to.startsWith('/#') ? location.pathname === '/' && location.hash === to.slice(1) : location.pathname.startsWith(to);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-shadow duration-300 ${
        scrolled ? 'border-line shadow-[0_6px_24px_-12px_rgb(15_44_34/0.25)]' : 'border-transparent'
      }`}
    >
      <div className="container-site flex items-center justify-between h-[var(--header-h)] gap-4 xl:gap-8">
        <Link to="/" viewTransition className="flex items-center gap-2.5 sm:gap-3 min-w-0" aria-label="Synat Rubber Products home">
          <img src={BRAND_ASSETS.logo} alt="" width={68} height={68} className="h-11 w-11 min-[400px]:h-13 min-[400px]:w-13 lg:h-17 lg:w-17 shrink-0" />
          <span className="flex flex-col leading-none min-w-0">
            <span className="type-sub text-[15px] min-[400px]:text-[17px] sm:text-[19px] lg:text-[23px] text-ink">Synat Rubber Products</span>
            <span className="max-[399px]:hidden text-[12px] sm:text-[13px] lg:text-[14px] text-ink-soft mt-1.5">Where precision meets quality</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:flex items-center 2xl:gap-3">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              viewTransition
              className={`relative px-3 py-2 text-[15px] 2xl:text-base font-medium whitespace-nowrap transition-colors ${
                isActive(item.to) ? 'text-green' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {item.label}
              {isActive(item.to) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-green rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <SiteSearch />
          <Link
            to="/enquiry"
            viewTransition
            aria-label={`Enquiry list, ${listed} ${listed === 1 ? 'product' : 'products'}`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-paper transition-colors"
          >
            <ClipboardList className="w-5 h-5" aria-hidden="true" />
            {listed > 0 && (
              <span key={listed} className="pop-in absolute right-0.5 top-0.5 min-w-5 h-5 px-1 rounded-full bg-red text-white text-[12px] font-semibold tabular inline-flex items-center justify-center">
                {listed}
              </span>
            )}
          </Link>
          <Link to="/enquiry" viewTransition className="btn btn-enquire ml-2 !hidden md:!inline-flex">
            Send enquiry
          </Link>
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-paper"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-t border-line bg-white"
          >
            <ul className="container-site py-3">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    viewTransition
                    className={`block py-3 text-lg type-sub border-b border-line/70 ${
                      isActive(item.to) ? 'text-green' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
              <li className="pt-4 pb-2">
                <Link to="/enquiry" viewTransition className="btn btn-enquire w-full">
                  Send enquiry
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
