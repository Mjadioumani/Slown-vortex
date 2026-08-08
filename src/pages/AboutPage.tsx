import { ArrowRight, Eye, HandHeart, Leaf, Recycle } from 'lucide-react';
import { useStore } from '../store';

export function AboutPage() {
  const { navigate } = useStore();

  const values = [
    { icon: <Recycle size={22} />, title: 'Durable', text: 'Chaque pièce est thrift, réduisant les déchets et donnant une seconde vie aux vêtements.' },
    { icon: <HandHeart size={22} />, title: 'Sélectionné', text: 'Nous inspectons personnellement chaque article pour la qualité, la coupe et le caractère.' },
    { icon: <Leaf size={22} />, title: 'Conscient', text: 'Mode lente plutôt que tendances éphémères. Acheter moins, choisir mieux, faire durer.' },
    { icon: <Eye size={22} />, title: 'Transparent', text: 'Pas de marges cachées. Des prix justes pour des pièces premium curatées.' },
  ];

  return (
    <main>
      <section className="relative h-[340px] overflow-hidden bg-black lg:h-[460px]">
        <img src="https://images.pexels.com/photos/168987/pexels-photo-168987.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="SLOWN VORTEX story" className="h-full w-full object-cover opacity-50 grayscale" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <p className="text-[13px] uppercase tracking-[0.3em] text-white/70">Notre Histoire</p>
          <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">Pièces avec un passé</h1>
          <p className="mt-5 max-w-md px-6 text-[14px] leading-7 text-white/75">Née d'un amour pour le vintage et d'une passion pour la mode durable.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-black/50">Qui sommes-nous</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl">Culture thrift,<br />style curaté.</h2>
            <p className="mt-6 text-[15px] leading-7 text-black/60">SLOWN VORTEX a vu le jour en 2024 avec une idée simple : de beaux vêtements ne devraient pas coûter la terre. Nous sélectionnons des pièces thrift et vintage premium, chacune choisie à la main pour sa qualité et son caractère.</p>
            <p className="mt-4 text-[15px] leading-7 text-black/60">Chaque article de notre collection a une histoire. Nous croyons en la seconde vie des vêtements, à la réduction des déchets, et à une mode durable accessible sans compromis sur le style.</p>
            <button onClick={() => navigate({ name: 'shop' })} className="mt-8 flex items-center gap-3 bg-black px-6 py-3 text-[13px] font-bold uppercase text-white transition hover:bg-neutral-700">Explorer la boutique <ArrowRight size={14} /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=700" alt="SLOWN VORTEX piece" className="h-64 w-full object-cover grayscale lg:h-80" />
            <img src="https://images.pexels.com/photos/28701960/pexels-photo-28701960.jpeg?auto=compress&cs=tinysrgb&w=700" alt="SLOWN VORTEX piece" className="mt-8 h-64 w-full object-cover grayscale lg:h-80" />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f5] px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-tight">Nos Valeurs</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-black text-white">{value.icon}</div>
                <h3 className="mt-5 text-sm font-bold uppercase">{value.title}</h3>
                <p className="mt-3 text-[14px] leading-6 text-black/55">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 text-center lg:px-10">
        <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-black/50">Notre Mission</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">Faire de la mode durable la norme, pas l'exception.</h2>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-7 text-black/55">Nous imaginons un futur où chaque garde-robe est pensée, chaque achat est intentionnel, et chaque pièce est aimée pendant des années.</p>
      </section>
    </main>
  );
}
