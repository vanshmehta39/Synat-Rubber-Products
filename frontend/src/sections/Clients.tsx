import { ClientTile } from '../components/ClientTile';
import { CLIENTS } from '../data/catalog';

export function Clients() {
  return (
    <section id="companies" className="bg-white py-16 sm:py-20 lg:py-28 scroll-mt-20 border-t border-line">
      <div className="container-site">
        <div className="settle max-w-2xl mb-10">
          <h2 className="type-heading section-title">Companies we supply</h2>
          <p className="mt-3 section-lead">
            Oilfield equipment makers, valve and flowline manufacturers and industrial firms rely on our seals. Select a
            company to visit its website.
          </p>
        </div>
        <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6" role="list">
          {CLIENTS.map((client, i) => (
            // The first company gets a double-width tile, so 11 companies fill 12 cells.
            <li key={client.name} className={`settle ${i === 0 ? 'col-span-2' : ''}`}>
              <ClientTile client={client} lead={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
