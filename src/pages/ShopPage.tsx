import { useMemo, useState } from 'react';
import { ChevronDown, Heart, SlidersHorizontal, X } from 'lucide-react';
import { useStore, formatPrice } from '../store';
import { products } from '../data';

const ALL_CATEGORIES = ['Tous', 'Hoodies', 'T-Shirts', 'Pantalons', 'Vestes', 'Accessoires'];
const GENDERS = ['Tous', 'Homme', 'Femme', 'Mixte'];
const SORTS = [
  { label: 'Nouveautés', value: 'newest' },
  { label: 'Prix croissant', value: 'price-asc' },
  { label: 'Prix décroissant', value: 'price-desc' },
  { label: 'Meilleures ventes', value: 'sold' },
] as const;
const PAGE_SIZE = 6;

export function ShopPage() {
  const { navigate, favorites, toggleFavorite, addToCart, search, setSearch } = useStore();
  const [category, setCategory] = useState('Tous');
  const [gender, setGender] = useState('Tous');
  const [maxPrice, setMaxPrice] = useState(25000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<(typeof SORTS)[number]['value']>('newest');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const matchCat = category === 'Tous' || p.category === category;
      const matchGender = gender === 'Tous' || p.gender === gender;
      const matchPrice = p.price <= maxPrice;
      const matchStock = !inStockOnly || p.inStock;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchGender && matchPrice && matchStock && matchSearch;
    });
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'sold') result = [...result].sort((a, b) => b.soldCount - a.soldCount);
    return result;
  }, [category, gender, maxPrice, inStockOnly, sort, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const currentProducts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetPage = () => setPage(1);

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-[13px] font-bold uppercase tracking-wider">Catégorie</p>
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => { setCategory(cat); resetPage(); }} className={`block text-left text-[14px] transition ${category === cat ? 'font-bold' : 'text-black/60 hover:text-black'}`}>{cat}</button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-[13px] font-bold uppercase tracking-wider">Genre</p>
        <div className="space-y-2">
          {GENDERS.map((g) => (
            <button key={g} onClick={() => { setGender(g); resetPage(); }} className={`block text-left text-[14px] transition ${gender === g ? 'font-bold' : 'text-black/60 hover:text-black'}`}>{g}</button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-[13px] font-bold uppercase tracking-wider">Prix max : {maxPrice.toLocaleString('fr-FR')} FCFA</p>
        <input type="range" min={5000} max={25000} step={500} value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); resetPage(); }} className="w-full accent-black" />
      </div>
      <div>
        <label className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => { setInStockOnly(e.target.checked); resetPage(); }} className="accent-black" />
          En stock uniquement
        </label>
      </div>
    </div>
  );

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-wider text-black/50">Accueil / Boutique</p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">Tous les produits</h1>
        <p className="mt-2 text-[14px] text-black/55">{filtered.length} articles</p>
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 border-y border-black/10 py-3">
        <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-[13px] font-bold uppercase lg:hidden"><SlidersHorizontal size={14} /> Filtres</button>
        <div className="hidden gap-1 lg:flex">
          {ALL_CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => { setCategory(cat); resetPage(); }} className={`px-3 py-1.5 text-[13px] font-medium uppercase transition ${category === cat ? 'bg-black text-white' : 'hover:bg-black/5'}`}>{cat}</button>
          ))}
        </div>
        <div className="relative">
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="appearance-none border border-black/20 py-2 pl-3 pr-8 text-[13px] font-medium uppercase outline-none">
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="flex gap-10">
        <aside className="hidden w-[200px] shrink-0 lg:block"><FilterContent /></aside>
        <div className="flex-1">
          <div className="mb-4 flex items-center gap-2 border-b border-black/20 pb-1 lg:hidden">
            <input value={search} onChange={(e) => { setSearch(e.target.value); resetPage(); }} placeholder="Rechercher..." className="flex-1 text-xs outline-none placeholder:text-black/50" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {currentProducts.map((product) => (
              <article key={product.id} className="group">
                <div role="button" tabIndex={0} onClick={() => navigate({ name: 'product', id: product.id })} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate({ name: 'product', id: product.id }); }} className="block w-full cursor-pointer">
                  <div className="relative aspect-square overflow-hidden bg-[#f1f1f1]">
                    <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105" />
                    {product.oldPrice && <span className="absolute left-2 top-2 bg-black px-2 py-1 text-[10px] font-bold uppercase text-white">Promo</span>}
                    {!product.inStock && <span className="absolute left-2 top-2 bg-neutral-500 px-2 py-1 text-[10px] font-bold uppercase text-white">Épuisé</span>}
                    <button onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); }} aria-label="Favorite" className="absolute right-2 top-2">
                      <Heart size={16} fill={favorites.includes(product.id) ? '#111' : 'white'} className="text-black" />
                    </button>
                  </div>
                  <h3 className="mt-3 text-left text-[14px] font-medium">{product.name}</h3>
                  <div className="mt-1 flex items-center gap-2 text-left">
                    <span className="text-[14px]">{formatPrice(product.price)}</span>
                    {product.oldPrice && <span className="text-[13px] text-black/40 line-through">{formatPrice(product.oldPrice)}</span>}
                  </div>
                </div>
                <button onClick={() => addToCart(product, product.sizes[0], product.colors[0])} disabled={!product.inStock} className="mt-3 w-full bg-black py-2.5 text-[11px] font-bold uppercase tracking-wide text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300">{product.inStock ? 'Ajouter au panier' : 'Épuisé'}</button>
              </article>
            ))}
          </div>
          {!currentProducts.length && <p className="py-20 text-center text-sm text-black/50">Aucun produit ne correspond à vos filtres.</p>}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`h-8 w-8 text-[13px] font-bold transition ${page === i + 1 ? 'bg-black text-white' : 'border border-black/20 hover:border-black'}`}>{i + 1}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="absolute inset-0 bg-black/35" />
          <aside className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between"><p className="text-sm font-bold uppercase">Filtres</p><button onClick={() => setFiltersOpen(false)}><X size={18} /></button></div>
            <FilterContent />
            <button onClick={() => setFiltersOpen(false)} className="mt-8 w-full bg-black py-3 text-[13px] font-bold uppercase text-white">Voir {filtered.length} résultats</button>
          </aside>
        </div>
      )}
    </main>
  );
}
