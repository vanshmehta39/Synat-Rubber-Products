import { ClientTile } from '../components/ClientTile';
import { CLIENTS } from '../data/catalog';

export function Clients() {
  return (
    <section id="clients" className="bg-white py-20 lg:py-28 scroll-mt-20 border-t border-line">
      <div className="container-site">
        <div className="max-w-2xl mb-10">
          <h2 className="type-heading text-3xl sm:text-[2.5rem]">Companies we supply</h2>
          <p className="mt-3 text-ink-soft text-[17px]">
            Oilfield equipment makers, valve and flowline manufacturers and industrial firms rely on our seals. Select a
            company to visit its website.
          </p>
        </div>
        <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4" role="list">
          {CLIENTS.map((client) => (
            <li key={client.name}>
              <ClientTile client={client} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
