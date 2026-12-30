import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DailyBake from './components/DailyBake';
import Menu from './components/Menu';
import Story from './components/Story';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import {
  bakeryInfo,
  heroHighlights,
  bakeSchedule,
  menuCategories,
  storyInfo,
  reviews,
  contactInfo,
  bakeryImages,
} from './data/bakeryData';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  const handleAddItem = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
    showToast(`Added ${item.name} to your bag`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header
        brandName={bakeryInfo.name}
        announcement={bakeryInfo.announcement}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main id="top">
        <Hero
          name={bakeryInfo.name}
          tagline={bakeryInfo.tagline}
          heroImage={bakeryImages.hero}
          highlights={heroHighlights}
        />

        <DailyBake schedule={bakeSchedule} />

        <Menu
          intro={bakeryInfo.menuIntro}
          categories={menuCategories}
          categoryImages={bakeryImages.categories}
          cartItems={cartItems}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
        />

        <Story story={storyInfo} image={bakeryImages.story} />

        <Testimonials reviews={reviews} />

        <Contact contact={contactInfo} interiorImage={bakeryImages.interior} />
      </main>

      <Footer
        brandName={bakeryInfo.name}
        year={bakeryInfo.year}
        note={bakeryInfo.footerNote}
        contact={contactInfo}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
      />

      <div className={`toast ${toastMessage ? 'show' : ''}`} role="status" aria-live="polite">
        <span>{toastMessage}</span>
        <button
          type="button"
          onClick={() => {
            setToastMessage('');
            setIsCartOpen(true);
          }}
        >
          View Bag
        </button>
      </div>
    </>
  );
}
