import { ArrowUpRight } from 'lucide-react';
import type { Client } from '../data/catalog';

const initials = (name: string) =>
  name
    .replace(/\b(Pvt|Ltd|Private|Limited|Industries|Products)\b\.?/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

/** Stock mark for clients without a logo: initials on a ring, echoing the seal motif. */
function Monogram({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 shrink-0">
        <circle cx="32" cy="32" r="27" fill="none" stroke="var(--color-green)" strokeWidth="6" />
        <circle cx="32" cy="32" r="27" fill="none" stroke="var(--color-red)" strokeWidth="6" strokeDasharray="10 160" strokeDashoffset="-30" />
        <text x="32" y="38.5" textAnchor="middle" fontSize="18" fontWeight="760" fill="var(--color-forest)" style={{ fontStretch: '115%' }}>
          {initials(name)}
        </text>
      </svg>
      <span className="hidden sm:inline type-sub text-[15px] text-forest leading-tight">{name.replace(/\s*Pvt\.? Ltd\.?$/i, '')}</span>
    </div>
  );
}

export function ClientTile({ client }: { client: Client }) {
  const body = (
    <>
      <div className="h-20 sm:h-28 flex items-center justify-center px-3 sm:px-6">
        {client.logo ? (
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            loading="lazy"
            decoding="async"
            className="max-h-12 sm:max-h-[4.25rem] max-w-full object-contain transition-[filter,opacity] duration-300 grayscale-[35%] opacity-90 group-hover:grayscale-0 group-hover:opacity-100"
          />
        ) : (
          <Monogram name={client.name} />
        )}
      </div>
      <div className="border-t border-line px-3 sm:px-4 py-2.5 sm:py-3 flex items-start justify-between gap-2 sm:gap-3 flex-1">
        <div className="min-w-0">
          <p className="text-[13px] sm:text-[14px] font-semibold text-ink leading-snug">{client.name}</p>
          {client.sector && <p className="text-[12px] sm:text-[13px] text-ink-soft">{client.sector}</p>}
        </div>
        {client.url && (
          <ArrowUpRight
            className="w-4 h-4 mt-0.5 shrink-0 text-ink-soft transition-transform duration-300 group-hover:text-green group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </div>
    </>
  );

  const shell =
    'group flex flex-col h-full bg-white rounded-lg border border-line overflow-hidden transition-[border-color,box-shadow] duration-300';

  return client.url ? (
    <a
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${client.name} website (opens in a new tab)`}
      className={`${shell} hover:border-green/50 hover:shadow-[0_18px_40px_-26px_rgb(15_44_34/0.5)]`}
    >
      {body}
    </a>
  ) : (
    <div className={shell}>{body}</div>
  );
}
