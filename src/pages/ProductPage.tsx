import { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Minus, Plus, Star, Truck } from 'lucide-react';
import { useStore, formatPrice, buildWhatsAppLink } from '../store';
import { products } from '../data';

export function ProductPage({ id }: { id: number }) {
  const { navigate, addToCart, favorites, toggleFavorite } = useStore();
  const product = products.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [color, setColor] = useState(product?.colors[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);

  const similar = useMemo(() => products.filter((p) => p.category === product?.category && p.id !== id).slice(0, 4), [product, id]);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1440px] px-6 py-20 text-center">
        <p className="text-sm text-black/60">Product not found.</p>
        <button onClick={() => navigate({ name: 'shop' })} className="mt-6 bg-black px-6 py-3 text-[13px] font-bold uppercase text-white">Back to shop</button>
      </main>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = `Bonjour SLOWN VORTEX, je souhaite commander :\n\nProduit : ${product.name}\nPrix : ${formatPrice(product.price)}\nTaille : ${size}\nCouleur : ${color}\nQuantité : ${quantity}\nTotal : ${formatPrice(product.price * quantity)}`;
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
      <p className="mb-6 text-[13px] uppercase tracking-wider text-black/50">
        <button onClick={() => navigate({ name: 'home' })} className="hover:text-black">Home</button> / <button onClick={() => navigate({ name: 'shop' })} className="hover:text-black">Shop</button> / <span>{product.name}</span>
      </p>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden bg-[#f1f1f1]">
            <img src={product.gallery[activeImage]} alt={product.name} className={`h-full w-full cursor-zoom-in object-cover grayscale transition ${zoom ? 'scale-150' : 'scale-100'}`} onClick={() => setZoom(!zoom)} />
            {product.oldPrice && <span className="absolute left-3 top-3 bg-black px-2.5 py-1.5 text-[11px] font-bold uppercase text-white">Sale</span>}
            <button onClick={() => toggleFavorite(product.id)} aria-label="Favorite" className="absolute right-3 top-3">
              <Heart size={18} fill={favorites.includes(product.id) ? '#111' : 'white'} className="text-black" />
            </button>
            {product.gallery.length > 1 && (
              <>
                <button onClick={() => setActiveImage((activeImage - 1 + product.gallery.length) % product.gallery.length)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 transition hover:bg-white" aria-label="Previous image"><ChevronLeft size={18} /></button>
                <button onClick={() => setActiveImage((activeImage + 1) % product.gallery.length)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 transition hover:bg-white" aria-label="Next image"><ChevronRight size={18} /></button>
              </>
            )}
          </div>
          {product.gallery.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.gallery.map((img, index) => (
                <button key={index} onClick={() => setActiveImage(index)} className={`h-20 w-16 overflow-hidden border-2 ${activeImage === index ? 'border-black' : 'border-transparent'}`}>
                  <img src={img} alt={`${product.name} ${index + 1}`} className="h-full w-full object-cover grayscale" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill={i < Math.round(product.rating) ? '#111' : 'none'} className="text-black" />)}</div>
            <span className="text-[14px] text-black/55">{product.rating} · {product.reviewsCount} reviews</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="text-sm text-black/40 line-through">{formatPrice(product.oldPrice)}</span>}
          </div>
          <p className="mt-5 text-[15px] leading-7 text-black/60">{product.description}</p>

          <div className="mt-6 space-y-4 border-y border-black/10 py-5">
            <div className="flex justify-between text-[14px]"><span className="text-black/50">Material</span><span className="font-medium">{product.material}</span></div>
            <div className="flex justify-between text-[14px]"><span className="text-black/50">Category</span><span className="font-medium">{product.category}</span></div>
            <div className="flex justify-between text-[14px]"><span className="text-black/50">Availability</span><span className={product.inStock ? 'font-medium text-green-700' : 'font-medium text-neutral-500'}>{product.inStock ? 'In stock' : 'Sold out'}</span></div>
            <div className="flex justify-between text-[14px]"><span className="text-black/50">Sold</span><span className="font-medium">{product.soldCount}+ pieces</span></div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-wider">Size: <span className="text-black/60">{size}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`min-w-[44px] border py-2.5 text-[14px] font-medium transition ${size === s ? 'border-black bg-black text-white' : 'border-black/20 hover:border-black'}`}>{s}</button>)}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-wider">Color: <span className="text-black/60">{color}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => <button key={c} onClick={() => setColor(c)} className={`border px-4 py-2.5 text-[14px] font-medium transition ${color === c ? 'border-black bg-black text-white' : 'border-black/20 hover:border-black'}`}>{c}</button>)}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border border-black/20">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-3" aria-label="Decrease"><Minus size={14} /></button>
              <span className="px-4 text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-3" aria-label="Increase"><Plus size={14} /></button>
            </div>
            <span className="text-sm font-bold">{formatPrice(product.price * quantity)}</span>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => addToCart(product, size, color, quantity)} disabled={!product.inStock} className="flex-1 bg-black py-4 text-[13px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300">Ajouter au panier</button>
            <button onClick={handleWhatsAppOrder} className="flex-1 border-2 border-black py-4 text-[13px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white">Commander sur WhatsApp</button>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[13px] text-black/55"><Truck size={14} /> Livraison gratuite dès 15 000 FCFA · Retours sous 14 jours</div>
        </div>
      </div>

      <section className="mt-16 border-t border-black/10 pt-12">
        <h2 className="text-lg font-bold uppercase">Avis clients</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {[
            { name: 'Aarav S.', rating: 5, text: 'Qualité incroyable ! Le lavage vintage est parfait et la taille correspond exactement à la description.' },
            { name: 'Priya M.', rating: 4, text: "J'adore la pièce. La livraison était rapide et le tissu est de qualité premium." },
          ].map((review) => (
            <div key={review.name} className="border border-black/10 p-6">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-bold">{review.name}</p>
                <div className="flex">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={12} fill={i < review.rating ? '#111' : 'none'} className="text-black" />)}</div>
              </div>
              <p className="mt-3 text-[14px] leading-6 text-black/60">{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {similar.length > 0 && (
        <section className="mt-16 border-t border-black/10 pt-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold uppercase">Vous aimerez aussi</h2>
            <button onClick={() => navigate({ name: 'shop' })} className="flex items-center gap-2 text-[13px] font-bold uppercase">Voir tout <ArrowRight size={12} /></button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {similar.map((p) => (
              <button key={p.id} onClick={() => { navigate({ name: 'product', id: p.id }); setActiveImage(0); }} className="group text-left">
                <div className="aspect-square overflow-hidden bg-[#f1f1f1]"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105" /></div>
                <h3 className="mt-3 text-[14px] font-medium">{p.name}</h3>
                <p className="mt-1 text-[14px]">{formatPrice(p.price)}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
