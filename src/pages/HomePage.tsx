import { ArrowRight, Box, Headphones, Heart, ShieldCheck, Truck } from 'lucide-react';
import { useStore, formatPrice } from '../store';
import { products, categories } from '../data';

export function HomePage() {
  const { navigate, favorites, toggleFavorite, addToCart, search, setSearch } = useStore();

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main id="top">
      <section className="relative mx-auto max-w-[1440px] overflow-hidden bg-[#171717] lg:h-[430px]">
        <img src="https://images.pexels.com/photos/8612656/pexels-photo-8612656.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="Neon streetwear collection" className="h-[390px] w-full object-cover object-center opacity-80 lg:h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-0 flex items-center px-8 lg:px-[110px]">
          <div className="max-w-[330px] text-white">
            <p className="mb-4 text-[13px] uppercase tracking-[0.16em]">Nouveautés</p>
            <h1 className="text-4xl font-extrabold uppercase leading-[0.96] tracking-tight sm:text-5xl">Thrifted.<br />Curated.</h1>
            <p className="mt-5 max-w-[250px] text-[14px] leading-5 text-white/80">Pièces thrift premium. Sélectionnées à la main. Au juste prix.</p>
            <button onClick={() => navigate({ name: 'shop' })} className="mt-6 inline-block bg-white px-5 py-3 text-[13px] font-bold uppercase text-black transition hover:bg-black hover:text-white">Acheter maintenant</button>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10"><div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
        <Benefit icon={<Truck size={19} />} title="Livraison gratuite" text="Dès 15 000 FCFA d'achat" />
        <Benefit icon={<ShieldCheck size={19} />} title="Qualité premium" text="Sélectionné et vérifié" />
        <Benefit icon={<Box size={19} />} title="Retours faciles" text="Retours sans tracas" />
        <Benefit icon={<Headphones size={19} />} title="Support 24/7" text="On est là pour vous" />
      </div></section>

      <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
        <h2 className="mb-5 text-center text-[15px] font-extrabold uppercase">Par catégorie</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <button key={category.name} onClick={() => navigate({ name: 'shop' })} className="group relative aspect-square overflow-hidden bg-[#ededed]">
              <img src={category.image} alt={category.name} className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/45" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="text-sm font-bold uppercase sm:text-base">{category.name}</span>
                <span className="mt-3 bg-white px-3 py-2 text-[11px] font-bold uppercase text-black opacity-0 transition group-hover:opacity-100">Voir</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10"><div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
        <h2 className="mb-5 text-center text-[15px] font-extrabold uppercase">Tendances</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {filtered.slice(0, 6).map((product) => (
            <article key={product.id} className="group relative">
              <div role="button" tabIndex={0} onClick={() => navigate({ name: 'product', id: product.id })} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate({ name: 'product', id: product.id }); }} className="block w-full cursor-pointer">
                <div className="relative aspect-square overflow-hidden bg-[#f1f1f1]">
                  <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105" />
                  {product.oldPrice && <span className="absolute left-2 top-2 bg-black px-2 py-1 text-[10px] font-bold uppercase text-white">Promo</span>}
                  <button onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); }} aria-label="Favorite" className="absolute right-2 top-2">
                    <Heart size={16} fill={favorites.includes(product.id) ? '#111' : 'white'} className="text-black" />
                  </button>
                </div>
                <h3 className="mt-3 text-left text-[14px] font-medium">{product.name}</h3>
                <p className="mt-1 text-left text-[14px]">{formatPrice(product.price)}</p>
              </div>
              <button onClick={() => addToCart(product, product.sizes[0], product.colors[0])} className="mt-3 w-full bg-black py-2.5 text-[11px] font-bold uppercase tracking-wide text-white transition hover:bg-neutral-700">Ajouter au panier</button>
            </article>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <button onClick={() => navigate({ name: 'shop' })} className="border border-black px-6 py-3 text-[13px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white">Voir tous les produits</button>
        </div>
      </div></section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-3 px-6 pb-12 sm:grid-cols-3 lg:px-10">
        <Promo image="https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&w=900" title="Nouveautés" text="Chaque semaine" onClick={() => navigate({ name: 'shop' })} />
        <Promo image="https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=900" title="Thrift premium" text="Pièces sélectionnées" onClick={() => navigate({ name: 'collections' })} />
        <Promo image="https://images.pexels.com/photos/8499089/pexels-photo-8499089.jpeg?auto=compress&cs=tinysrgb&w=900" title="Jusqu'à -50%" text="Temps limité" onClick={() => navigate({ name: 'shop' })} />
      </section>

      <section className="bg-black text-white"><div className="mx-auto flex max-w-[1440px] items-center gap-4 overflow-hidden px-6 py-4 lg:px-10">
        <div className="min-w-[130px]"><p className="text-[13px] font-bold uppercase">Suivez-nous sur Instagram</p><p className="mt-1 text-[13px] text-white/60">@slownvortex</p></div>
        <div className="flex flex-1 gap-2 overflow-hidden">{['18794647', '1311588', '28701960', '20248583', '33919350', '14241847'].map((id) => <img key={id} src={`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=240`} alt="Neon style" className="h-12 w-12 shrink-0 object-cover grayscale" />)}</div>
        <ArrowRight size={18} />
      </div></section>
    </main>
  );
}

function Benefit({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <div className="flex items-center gap-3 border-r border-black/10 px-4 py-5 last:border-0 lg:justify-center"><span>{icon}</span><div><p className="text-[11px] font-bold uppercase">{title}</p><p className="mt-1 text-[11px] text-black/55">{text}</p></div></div>;
}

function Promo({ image, title, text, onClick }: { image: string; title: string; text: string; onClick: () => void }) {
  return <button onClick={onClick} className="relative h-[125px] overflow-hidden bg-black text-left"><img src={image} alt={title} className="h-full w-full object-cover opacity-55 grayscale" /><div className="absolute inset-0 flex flex-col justify-center px-6 text-white"><p className="text-sm font-bold uppercase">{title}</p><p className="mt-1 text-[13px]">{text}</p><span className="mt-3 w-fit bg-white px-3 py-1.5 text-[11px] font-bold uppercase text-black">Explorer</span></div></button>;
}
