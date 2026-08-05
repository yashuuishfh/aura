import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroArcCarousel } from './components/HeroArcCarousel';
import { Ingredients3D } from './components/Ingredients3D';
import { SignatureShowcase } from './components/SignatureShowcase';
import { InteractiveMenu } from './components/InteractiveMenu';
import { ChefStory } from './components/ChefStory';
import { LuxuryGallery } from './components/LuxuryGallery';
import { Testimonials } from './components/Testimonials';
import { ReservationSection } from './components/ReservationSection';
import { ContactAndMap } from './components/ContactAndMap';
import { CartDrawer } from './components/CartDrawer';
import { DishModal } from './components/3DDishModal';
import { Footer } from './components/Footer';
import { Dish, CartItem } from './types';
import { HERO_DISHES } from './data/restaurantData';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { dish: HERO_DISHES[0], quantity: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selected3DDish, setSelected3DDish] = useState<Dish | null>(null);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (dish: Dish) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.dish.id === dish.id);
      if (existing) {
        return prev.map((i) =>
          i.dish.id === dish.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.dish.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToReservation = () => {
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 font-sans selection:bg-[#d4af37] selection:text-[#0b0c10] ${
      isDarkTheme ? 'bg-[#0b0c10] text-slate-100 dark' : 'bg-[#faf8f5] text-slate-900'
    }`}>
      {/* Custom Magnetic Cursor Follower */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={handleScrollToReservation}
        isDarkTheme={isDarkTheme}
        onToggleTheme={() => setIsDarkTheme(!isDarkTheme)}
      />

      {/* Hero Section: Revolving Food Carousel (Uploaded Video Design) */}
      <HeroArcCarousel
        onAddToCart={handleAddToCart}
        onOpen3DModal={(dish) => setSelected3DDish(dish)}
        onOpenReservation={handleScrollToReservation}
        isDarkTheme={isDarkTheme}
      />

      {/* 3D Floating Ingredients Explorer */}
      <Ingredients3D isDarkTheme={isDarkTheme} />

      {/* Apple-Style Signature Showcase */}
      <SignatureShowcase
        onAddToCart={handleAddToCart}
        onOpen3DModal={(dish) => setSelected3DDish(dish)}
        isDarkTheme={isDarkTheme}
      />

      {/* Complete Interactive Menu Browser */}
      <InteractiveMenu
        onAddToCart={handleAddToCart}
        onOpen3DModal={(dish) => setSelected3DDish(dish)}
        isDarkTheme={isDarkTheme}
      />

      {/* Executive Chef Story & Michelin Timeline */}
      <ChefStory isDarkTheme={isDarkTheme} />

      {/* Luxury Photo Gallery */}
      <LuxuryGallery isDarkTheme={isDarkTheme} />

      {/* Michelin & Critic Reviews Carousel */}
      <Testimonials isDarkTheme={isDarkTheme} />

      {/* Glassmorphic VIP Reservation Panel */}
      <ReservationSection isDarkTheme={isDarkTheme} />

      {/* Location & Interactive Map */}
      <ContactAndMap isDarkTheme={isDarkTheme} />

      {/* Footer */}
      <Footer isDarkTheme={isDarkTheme} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        isDarkTheme={isDarkTheme}
      />

      {/* 3D Dish Inspection Modal */}
      <DishModal
        dish={selected3DDish}
        onClose={() => setSelected3DDish(null)}
        onAddToCart={handleAddToCart}
        isDarkTheme={isDarkTheme}
      />
    </div>
  );
}
