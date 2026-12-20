import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function NotFoundPage({ message = 'This page doesn’t exist or has moved.' }: { message?: string }) {
  useDocumentTitle('Page not found');
  return (
    <div className="container-site py-24 lg:py-32 flex flex-col items-start gap-5 max-w-2xl">
      <svg viewBox="0 0 64 64" className="w-16 h-16" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="none" stroke="var(--color-green)" strokeWidth="7" strokeDasharray="140 24" strokeLinecap="round" transform="rotate(-60 32 32)" />
      </svg>
      <h1 className="type-heading text-3xl sm:text-4xl">Page not found</h1>
      <p className="text-[17px] text-ink-soft">{message} Browse the catalogue or send us an enquiry and we’ll help you find the right part.</p>
      <div className="flex flex-wrap gap-3 mt-2">
        <Link to="/products" viewTransition className="btn btn-primary">Browse products</Link>
        <Link to="/enquiry" viewTransition className="btn btn-enquire">Send enquiry</Link>
      </div>
    </div>
  );
}
