import { ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { collections } from '../data';

export function CollectionsPage() {
  const { navigate } = useStore();

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
      <div className="mb-8">
        <p className="text-[13px] uppercase tracking-wider text-black/50">Accueil / Collections</p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Nos Collections</h1>
        <p className="mt-2 max-w-md text-[14px] leading-6 text-black/55">Des drops curatés, chacun avec son histoire. Explorez les collections qui définissent SLOWN VORTEX.</p>
      </div>

      <div className="space-y-4">
        {collections.map((collection, index) => (
          <button key={collection.name} onClick={() => navigate({ name: 'shop' })} className="group relative block h-[280px] w-full overflow-hidden bg-black text-left sm:h-[360px]">
            <img src={collection.image} alt={collection.name} className="h-full w-full object-cover opacity-60 grayscale transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 text-white lg:px-16">
              <p className="text-[13px] uppercase tracking-[0.2em] text-white/70">Collection {String(index + 1).padStart(2, '0')} · {collection.count} pièces</p>
              <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">{collection.name}</h2>
              <p className="mt-3 max-w-sm text-[14px] leading-6 text-white/70">{collection.description}</p>
              <span className="mt-5 flex w-fit items-center gap-3 bg-white px-5 py-3 text-[11px] font-bold uppercase text-black transition group-hover:bg-black group-hover:text-white">Explorer la collection <ArrowRight size={14} /></span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
