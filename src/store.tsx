import { type ReactNode, createContext, useContext, useMemo, useState, useCallback } from 'react';
import { Heart, ShoppingBag, UserRound, Menu, Search, X } from 'lucide-react';

export type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  category: string;
  gender: 'Homme' | 'Femme' | 'Mixte';
  sizes: string[];
  colors: string[];
  description: string;
  material: string;
  rating: number;
  reviewsCount: number;
  soldCount: number;
  inStock: boolean;
};

export type CartItem = { product: Product; quantity: number; size: string; color: string };

export type Page =
  | { name: 'home' }
  | { name: 'shop' }
  | { name: 'collections' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'product'; id: number }
  | { name: 'shipping' }
  | { name: 'returns' }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'faq' }
  | { name: 'track-order' }
  | { name: 'size-guide' };

type StoreState = {
  page: Page;
  navigate: (page: Page) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  changeQuantity: (id: number, size: string, color: string, amount: number) => void;
  removeFromCart: (id: number, size: string, color: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  search: string;
  setSearch: (value: string) => void;
};

const StoreContext = createContext<StoreState | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>({ name: 'home' });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState('');

  const navigate = useCallback((next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback((product: Product, size: string, color: string, quantity = 1) => {
    setCart((items) => {
      const existing = items.find((item) => item.product.id === product.id && item.size === size && item.color === color);
      if (existing) return items.map((item) => item.product.id === product.id && item.size === size && item.color === color ? { ...item, quantity: item.quantity + quantity } : item);
      return [...items, { product, quantity, size, color }];
    });
    setCartOpen(true);
  }, []);

  const changeQuantity = useCallback((id: number, size: string, color: string, amount: number) => {
    setCart((items) => items.map((item) => item.product.id === id && item.size === size && item.color === color ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item).filter((item) => item.quantity > 0));
  }, []);

  const removeFromCart = useCallback((id: number, size: string, color: string) => {
    setCart((items) => items.filter((item) => !(item.product.id === id && item.size === size && item.color === color)));
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((ids) => ids.includes(id) ? ids.filter((itemId) => itemId !== id) : [...ids, id]);
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [cart]);

  const value: StoreState = {
    page, navigate, cart, addToCart, changeQuantity, removeFromCart, clearCart, cartCount, cartTotal,
    cartOpen, setCartOpen, favorites, toggleFavorite, search, setSearch,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const formatPrice = (price: number) => `${price.toLocaleString('fr-FR')} FCFA`;

export const WHATSAPP_NUMBER = '2250170505903';

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id="vortex-blade" d="M 21.97,-1.15 C 25.96,-0.83 36.88,-0.36 43.94,2.30 C 51.00,4.97 58.64,9.17 64.31,14.85 C 69.98,20.52 75.35,28.79 77.94,36.35 C 80.53,43.90 81.14,59.20 79.86,60.18 C 78.59,61.16 74.26,48.68 70.29,42.23 C 66.31,35.79 61.47,27.55 56.01,21.50 C 50.56,15.45 43.54,9.47 37.53,5.94 C 31.53,2.42 22.59,1.53 20.00,0.35 C 17.40,-0.83 17.98,-1.48 21.97,-1.15 Z" />
      </defs>
      <g transform="translate(100,100)" fill="currentColor">
        <use href="#vortex-blade" transform="rotate(0)" />
        <use href="#vortex-blade" transform="rotate(40)" />
        <use href="#vortex-blade" transform="rotate(80)" />
        <use href="#vortex-blade" transform="rotate(120)" />
        <use href="#vortex-blade" transform="rotate(160)" />
        <use href="#vortex-blade" transform="rotate(200)" />
        <use href="#vortex-blade" transform="rotate(240)" />
        <use href="#vortex-blade" transform="rotate(280)" />
        <use href="#vortex-blade" transform="rotate(320)" />
      </g>
      <circle cx="100" cy="100" r="47" fill="#f2f0eb" />
      <circle cx="100" cy="100" r="47" fill="none" stroke="currentColor" strokeWidth="2" />
      <g fill="currentColor" stroke="currentColor">
        <circle cx="82" cy="59" r="18" stroke="none" />
        <circle cx="118" cy="59" r="18" stroke="none" />
        <path d="M 92,64 Q 100,73 108,64 L 108,69 Q 100,80 92,69 Z" fill="#f2f0eb" stroke="none" />
        <path
          d="M 100,62 C 125,62 140,79 140,103 C 140,125 131,142 114,152 C 108,155.5 104,157.5 100,158 C 96,157.5 92,155.5 86,152 C 69,142 60,125 60,103 C 60,79 75,62 100,62 Z"
          fill="#f2f0eb"
          stroke="currentColor"
          strokeWidth="3.4"
        />
        <path d="M 64,82 C 77,71 123,71 136,82 L 131,91 C 118,81 82,81 69,91 Z" fill="currentColor" stroke="none" />
        <g stroke="#f2f0eb" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M 78,88 L 86,76" />
          <path d="M 92,86 L 100,74" />
          <path d="M 106,86 L 114,74" />
          <path d="M 120,88 L 128,76" />
        </g>
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <line x1="96" y1="90" x2="96" y2="99" />
          <line x1="100" y1="87" x2="100" y2="99" />
          <line x1="104" y1="90" x2="104" y2="99" />
        </g>
        <path d="M 74,110 Q 86,101 98,110 Q 86,117 74,110 Z" stroke="none" />
        <path d="M 102,110 Q 114,101 126,110 Q 114,117 102,110 Z" stroke="none" />
        <path d="M 100,99 L 100,129 M 93,131 Q 100,136 107,131" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <line x1="70" y1="124" x2="78" y2="131" />
          <line x1="130" y1="124" x2="122" y2="131" />
        </g>
        <path d="M 87,141 Q 100,146 113,141 Q 100,144 87,141 Z" stroke="none" />
      </g>
    </svg>
  );
}

export function Header() {
  const { navigate, favorites, setCartOpen, cartCount, search, setSearch } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Accueil', page: { name: 'home' } },
    { label: 'Boutique', page: { name: 'shop' } },
    { label: 'Collections', page: { name: 'collections' } },
    { label: 'À propos', page: { name: 'about' } },
    { label: 'Contact', page: { name: 'contact' } },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><Menu size={20} /></button>
        <button onClick={() => navigate({ name: 'home' })} className="flex items-center gap-2">
          <Logo className="h-8 w-8 shrink-0" />
          <span className="whitespace-nowrap text-[15px] font-extrabold tracking-[-0.03em] sm:text-[17px]">SLOWN VORTEX</span>
        </button>
        <nav className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 top-[66px] w-full flex-col gap-5 border-b border-black/10 bg-white p-6 lg:static lg:flex lg:w-auto lg:flex-row lg:gap-9 lg:border-0 lg:p-0`}>
          {navItems.map((item) => (
            <button key={item.label} onClick={() => { navigate(item.page); setMenuOpen(false); }} className="text-left text-[13px] font-medium uppercase transition hover:font-bold">{item.label}</button>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-2 border-b border-black pb-1 sm:flex">
            <Search size={17} strokeWidth={1.7} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search" placeholder="Rechercher" className="w-20 text-xs outline-none placeholder:text-black" />
          </div>
          <button aria-label="Account" className="hidden sm:block" onClick={() => navigate({ name: 'shop' })}><UserRound size={17} strokeWidth={1.7} /></button>
          <button aria-label="Favorites" onClick={() => navigate({ name: 'shop' })}>
            <Heart size={18} strokeWidth={1.7} fill={favorites.length ? '#111' : 'none'} />
          </button>
          <button aria-label="Cart" className="relative" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={18} strokeWidth={1.7} />
            {cartCount > 0 && <span className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] text-white">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { navigate } = useStore();
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
        <div>
          <button onClick={() => navigate({ name: 'home' })} className="flex items-center gap-2">
            <Logo className="h-9 w-9 shrink-0" />
            <span className="text-[17px] font-extrabold tracking-[-0.03em]">SLOWN VORTEX</span>
          </button>
          <p className="mt-4 max-w-[200px] text-[14px] leading-5 text-black/60">Culture thrift, style curaté. Des pièces avec un passé, faites pour le présent.</p>
        </div>
        <FooterColumn title="Boutique" links={['Tous les produits', 'Hoodies', 'T-Shirts', 'Pantalons', 'Accessoires']} onLink={() => navigate({ name: 'shop' })} />
        <FooterColumn
          title="Société"
          links={['À propos', 'Contact', 'Livraison', 'Retours & Remboursements', 'Politique de confidentialité']}
          onLink={(link) => navigate(
            link === 'À propos' ? { name: 'about' }
            : link === 'Contact' ? { name: 'contact' }
            : link === 'Livraison' ? { name: 'shipping' }
            : link === 'Retours & Remboursements' ? { name: 'returns' }
            : { name: 'privacy' }
          )}
        />
        <FooterColumn
          title="Aide"
          links={['FAQ', 'Suivre ma commande', 'Guide des tailles', 'Conditions générales']}
          onLink={(link) => navigate(
            link === 'FAQ' ? { name: 'faq' }
            : link === 'Suivre ma commande' ? { name: 'track-order' }
            : link === 'Guide des tailles' ? { name: 'size-guide' }
            : { name: 'terms' }
          )}
        />
        <div>
          <p className="text-[13px] font-bold uppercase">Newsletter</p>
          <p className="mt-4 text-[14px] leading-5 text-black/60">Recevez les nouveautés et offres exclusives.</p>
          <form onSubmit={(event) => event.preventDefault()} className="mt-4 flex border border-black/20">
            <input type="email" required placeholder="Votre email" className="min-w-0 flex-1 px-3 py-2 text-[13px] outline-none" />
            <button aria-label="Subscribe" className="bg-black px-3 text-white">→</button>
          </form>
        </div>
      </div>
      <div className="border-t border-black/10 px-6 py-4 text-center text-[11px] text-black/40">© 2024 SLOWN VORTEX. Tous droits réservés.</div>
    </footer>
  );
}

function FooterColumn({ title, links, onLink }: { title: string; links: string[]; onLink: (link: string) => void }) {
  return (
    <div>
      <p className="text-[13px] font-bold uppercase">{title}</p>
      <div className="mt-4 space-y-2 text-[13px] text-black/65">
        {links.map((link) => <button key={link} onClick={() => onLink(link)} className="block text-left hover:text-black">{link}</button>)}
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, changeQuantity, removeFromCart, clearCart, cartCount, cartTotal } = useStore();

  if (!cartOpen) return null;

  const handlePay = () => {
    if (!cart.length) return;
    const lines = cart.map((item) => `• ${item.product.name} (Taille: ${item.size}, Couleur: ${item.color}) x${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`).join('\n');
    const message = `Bonjour SLOWN VORTEX, je souhaite payer ma commande :\n\n${lines}\n\nTotal : ${formatPrice(cartTotal)}\n\nMerci de me confirmer le paiement.`;
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    clearCart();
    setCartOpen(false);
  };

  const handleChat = () => {
    if (!cart.length) return;
    const lines = cart.map((item) => `• ${item.product.name} (Taille: ${item.size}, Couleur: ${item.color}) x${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`).join('\n');
    const message = `Bonjour SLOWN VORTEX, voici les articles que je souhaite commander :\n\n${lines}\n\nTotal : ${formatPrice(cartTotal)}\n\nJ'aimerais discuter pour finaliser.`;
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    clearCart();
    setCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50">
      <button aria-label="Close cart" onClick={() => setCartOpen(false)} className="absolute inset-0 bg-black/35" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 pb-5">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-widest">Votre panier</p>
            <h2 className="mt-1 text-lg font-bold">Panier ({cartCount})</h2>
          </div>
          <button onClick={() => setCartOpen(false)} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto py-6">
          {cart.length ? cart.map((item) => (
            <div key={`${item.product.id}-${item.size}-${item.color}`} className="mb-5 flex gap-3">
              <img src={item.product.image} alt={item.product.name} className="h-24 w-20 object-cover grayscale" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-xs font-medium">{item.product.name}</p>
                  <button onClick={() => removeFromCart(item.product.id, item.size, item.color)} aria-label="Remove"><X size={14} /></button>
                </div>
                <p className="mt-1 text-[13px] text-black/50">Taille : {item.size} · Couleur : {item.color}</p>
                <p className="mt-1 text-xs">{formatPrice(item.product.price)}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button onClick={() => changeQuantity(item.product.id, item.size, item.color, -1)} className="border px-2 text-xs" aria-label="Decrease">−</button>
                  <span className="text-xs">{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.product.id, item.size, item.color, 1)} className="border px-2 text-xs" aria-label="Increase">+</button>
                </div>
              </div>
            </div>
          )) : <div className="flex h-full items-center justify-center text-center text-sm text-black/50">Votre panier est vide.</div>}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-black/10 pt-5">
            <div className="mb-5 flex justify-between text-sm font-bold"><span>Total</span><span>{formatPrice(cartTotal)}</span></div>
            <button onClick={handlePay} className="w-full bg-black py-4 text-[13px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-700">Payer</button>
            <button onClick={handleChat} className="mt-3 w-full border-2 border-black py-4 text-[13px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white">Discuter avec le vendeur</button>
          </div>
        )}
      </aside>
    </div>
  );
}
