import { StoreProvider, useStore, Header, Footer, CartDrawer } from './store';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProductPage } from './pages/ProductPage';
import { ShippingPage } from './pages/ShippingPage';
import { ReturnsPage } from './pages/ReturnsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { FaqPage } from './pages/FaqPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { SizeGuidePage } from './pages/SizeGuidePage';

function AppContent() {
  const { page } = useStore();

  return (
    <div className="min-h-screen bg-white text-[#111]">
      <div className="bg-black px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-white">Livraison gratuite dès 15 000 FCFA d'achat</div>
      <Header />
      {page.name === 'home' && <HomePage />}
      {page.name === 'shop' && <ShopPage />}
      {page.name === 'collections' && <CollectionsPage />}
      {page.name === 'about' && <AboutPage />}
      {page.name === 'contact' && <ContactPage />}
      {page.name === 'product' && <ProductPage id={page.id} />}
      {page.name === 'shipping' && <ShippingPage />}
      {page.name === 'returns' && <ReturnsPage />}
      {page.name === 'privacy' && <PrivacyPage />}
      {page.name === 'terms' && <TermsPage />}
      {page.name === 'faq' && <FaqPage />}
      {page.name === 'track-order' && <TrackOrderPage />}
      {page.name === 'size-guide' && <SizeGuidePage />}
      <Footer />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
