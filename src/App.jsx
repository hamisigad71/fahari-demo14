import React, { useState } from 'react';
import { useRouter } from './utils/router';
import { foodymatData } from './data/foodymatData';
import TopBar from './components/TopBar';
import Header from './components/Header';
import PageBanner from './components/PageBanner';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SuperDeals from './components/SuperDeals';
import HowToOrder from './components/HowToOrder';
import SpecialOfferBanner from './components/SpecialOfferBanner';
import NewDishes from './components/NewDishes';
import WhyChooseUs from './components/WhyChooseUs';
import Chefs from './components/Chefs';
import AppDownload from './components/AppDownload';
import BlogPosts from './components/BlogPosts';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import MobileBottomNav from './components/MobileBottomNav';
import { ReservationSection, ContactSection } from './components/InnerPages';

export default function App() {
  const { route, navigate } = useRouter();
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [menuFilter, setMenuFilter] = useState({ category: '', query: '' });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added "${item.title}" to cart!`);
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const handleRemoveItem = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleCheckout = () => {
    alert("Thank you for your order! Proceeding to checkout...");
    setCart([]);
    setCartOpen(false);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchToMenu = ({ category, query }) => {
    setMenuFilter({ category: category || '', query: query || '' });
    navigate('/menu');
  };

  const handleSelectCategory = (cat) => {
    setMenuFilter({ category: cat, query: '' });
    navigate('/menu');
  };

  const orderMegaPizza = () => {
    handleAddToCart({
      id: 'special-fahari-platter',
      title: 'Garden Grill & Cocktail Combo',
      price: 3400,
      image: '/image/fahari/fahari-09.jpg'
    });
  };

  const renderMenuFilterBar = () => (
    <section className="pt-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF3F3] border border-pink-100">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuFilter((prev) => ({ ...prev, category: '' }))}
            className={`px-4 py-2 rounded-full text-xs font-bold font-['Quicksand'] cursor-pointer transition-colors ${
              !menuFilter.category ? 'bg-[#E9004B] text-white' : 'bg-white text-[#181818] hover:bg-pink-50'
            }`}
          >
            All Items
          </button>
          {foodymatData.categories.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setMenuFilter((prev) => ({ ...prev, category: c.name }))}
              className={`px-4 py-2 rounded-full text-xs font-bold font-['Quicksand'] cursor-pointer transition-colors ${
                menuFilter.category === c.name ? 'bg-[#E9004B] text-white' : 'bg-white text-[#181818] hover:bg-pink-50'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={menuFilter.query}
          onChange={(e) => setMenuFilter((prev) => ({ ...prev, query: e.target.value }))}
          placeholder="Filter dishes..."
          className="px-4 py-2 rounded-full bg-white border border-pink-200 text-xs text-[#181818] focus:outline-none focus:border-[#E9004B]"
        />
      </div>
    </section>
  );

  const renderPage = () => {
    switch (route) {
      case '/menu':
        return (
          <>
            <PageBanner
              title="Our Food Menu"
              subtitle="Browse categories, filter dishes, and add your favorites directly to cart."
              bgImage={foodymatData.hero.bgImage}
              onNavigate={navigate}
            />
            {renderMenuFilterBar()}
            <NewDishes onAddToCart={handleAddToCart} filter={menuFilter} />
            <SuperDeals onAddToCart={handleAddToCart} />
          </>
        );
      case '/shop':
        return (
          <>
            <PageBanner
              title="Shop & Super Deals"
              subtitle="Order fresh signature meals, mega-sale specials, and doorstep delivery bundles."
              bgImage={foodymatData.specialOffer.bgImage}
              onNavigate={navigate}
            />
            <SpecialOfferBanner onOrderNow={orderMegaPizza} />
            <SuperDeals onAddToCart={handleAddToCart} />
            <NewDishes onAddToCart={handleAddToCart} />
          </>
        );
      case '/about':
        return (
          <>
            <PageBanner
              title="About Fahari Lounge"
              subtitle="Coastal dining, tapas, and signature cocktails on Lamu Road, Malindi."
              bgImage={foodymatData.hero.bgImage}
              onNavigate={navigate}
            />
            <WhyChooseUs />
            <HowToOrder />
            <Chefs />
            <AppDownload onNavigate={navigate} />
          </>
        );
      case '/chefs':
        return (
          <>
            <PageBanner
              title="Our Spaces &amp; Lounge"
              subtitle="Explore our shaded garden terrace, velvet indoor lounge, and bar."
              bgImage={foodymatData.hero.bgImage}
              onNavigate={navigate}
            />
            <Chefs />
            <WhyChooseUs />
          </>
        );
      case '/blog':
        return (
          <>
            <PageBanner
              title="Culinary Blog"
              subtitle="Stories, grill notes, and cocktail pairings from Fahari Lounge Malindi."
              bgImage={foodymatData.blogPosts[0].image}
              onNavigate={navigate}
            />
            <BlogPosts onNavigate={navigate} expandMode />
          </>
        );
      case '/reservations':
        return (
          <>
            <PageBanner
              title="Table Reservations"
              subtitle="Book your dining table in Malindi or reserve space for group gatherings."
              bgImage={foodymatData.hero.bgImage}
              onNavigate={navigate}
            />
            <ReservationSection />
            <HowToOrder />
          </>
        );
      case '/contact':
        return (
          <>
            <PageBanner
              title="Contact Us"
              subtitle="Reach our Malindi lounge on Lamu Road or reserve your table."
              bgImage={foodymatData.hero.bgImage}
              onNavigate={navigate}
            />
            <ContactSection />
            <AppDownload onNavigate={navigate} />
          </>
        );
      default:
        return (
          <>
            <Hero onSearch={handleSearchToMenu} />
            <Categories onSelectCategory={handleSelectCategory} />
            <SuperDeals onAddToCart={handleAddToCart} />
            <HowToOrder />
            <SpecialOfferBanner onOrderNow={orderMegaPizza} />
            <NewDishes onAddToCart={handleAddToCart} />
            <WhyChooseUs />
            <Chefs />
            <AppDownload onNavigate={navigate} />
            <BlogPosts onNavigate={navigate} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#181818] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700 animate-slideUp">
          <div className="w-6 h-6 rounded-full bg-[#E9004B] flex items-center justify-center text-xs">
            <i className="fa-solid fa-check"></i>
          </div>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      <TopBar />

      <Header
        currentRoute={route}
        onNavigate={navigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1" key={route}>
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      <MobileBottomNav
        currentRoute={route}
        onNavigate={navigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}
