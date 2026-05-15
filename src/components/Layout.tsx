import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, Search, X, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Toaster } from 'react-hot-toast';
import { formatCurrency, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

function ExitIntentPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/50 p-2 rounded-full hover:bg-white text-brand-900 transition-colors">
           <X size={20} />
        </button>
        <div className="aspect-[2/1] relative bg-brand-900 overflow-hidden">
           <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800" alt="Special Offer" className="w-full h-full object-cover opacity-50" />
           <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
              <h2 className="font-serif text-3xl text-white">Wait! Don't leave empty handed.</h2>
           </div>
        </div>
        <div className="p-8 text-center bg-brand-100">
           <h3 className="font-serif text-2xl font-bold mb-2">Get 15% Off</h3>
           <p className="text-zinc-600 mb-6">Unlock an exclusive 15% discount on your first order when you join the DRESST Insider list.</p>
           <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); onClose(); toast.success('Discount applied to your email!'); }}>
             <input type="email" placeholder="Enter your email" required className="px-4 py-3 border border-zinc-300 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900 w-full" />
             <button type="submit" className="bg-brand-900 text-white py-3 rounded-md uppercase tracking-widest font-medium hover:bg-zinc-800 transition-colors">
               Unlock Offer
             </button>
           </form>
           <button onClick={onClose} className="mt-4 text-xs font-medium text-zinc-500 hover:text-zinc-900 underline">
              No thanks, I prefer paying full price.
           </button>
        </div>
      </motion.div>
    </div>
  );
}

function CartDrawer() {

  const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity, getCartTotal } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-zinc-200">
              <h2 className="font-serif text-2xl">Your Cart ({cart.length})</h2>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 space-y-4">
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p>Your cart is empty.</p>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="mt-4 px-6 py-2 bg-brand-900 text-white rounded-full hover:bg-zinc-800 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.cartItemId} className="flex gap-4">
                    <img src={item.images[0]} alt={item.name} className="w-24 h-32 object-cover rounded-md" />
                    <div className="flex-1 flex flex-col pt-1">
                      <div className="flex justify-between items-start">
                        <Link to={`/product/${item.id}`} onClick={() => setCartOpen(false)} className="font-medium hover:underline line-clamp-1">
                          {item.name}
                        </Link>
                        <button onClick={() => removeFromCart(item.cartItemId)} className="text-zinc-400 hover:text-red-500 transition-colors p-1">
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-sm text-zinc-500 mt-1">
                        {item.selectedColor} • {item.selectedSize}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-zinc-200 rounded-md">
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-zinc-50 transition-colors"
                          >-</button>
                          <span className="px-3 py-1 text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-zinc-50 transition-colors"
                          >+</button>
                        </div>
                        <span className="font-medium">{formatCurrency(item.price)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-zinc-200 p-6 bg-zinc-50 flex flex-col gap-4">
                <div className="flex items-center justify-between font-serif text-xl">
                  <span>Subtotal</span>
                  <span>{formatCurrency(getCartTotal())}</span>
                </div>
                <p className="text-xs text-zinc-500 text-center">Shipping & taxes calculated at checkout.</p>
                <Link 
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="w-full bg-brand-900 text-white py-4 rounded-full font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Navbar() {
  const { cart, wishlist, setCartOpen } = useStore();
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Men', path: '/shop?gender=Men' },
    { name: 'Women', path: '/shop?gender=Women' },
    { name: 'Bags', path: '/shop?category=Bags' },
    { name: 'Watches', path: '/shop?category=Watches' },
  ];

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Button */}
          <button 
            className="p-2 -ml-2 lg:hidden"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="font-serif text-3xl font-bold tracking-tight text-brand-900">
            DRESST
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-sm font-medium hover:text-brand-500 transition-colors uppercase tracking-widest relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors hidden sm:block">
              <User size={20} />
            </button>
            <Link to="/wishlist" className="p-2 hover:bg-zinc-100 rounded-full transition-colors relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-500 text-white text-[10px] flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button 
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-900 text-white text-[10px] flex items-center justify-center rounded-full">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-zinc-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-lg font-serif uppercase tracking-widest text-zinc-900"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-zinc-100 my-4" />
              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-sm uppercase tracking-widest p-2 hover:bg-zinc-50 rounded-md">
                  <User size={18} /> Account
                </button>
                <button className="flex items-center gap-2 text-sm uppercase tracking-widest p-2 hover:bg-zinc-50 rounded-md">
                  <Search size={18} /> Search
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <h3 className="font-serif text-3xl font-bold">DRESST</h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Dress Sharp. Live Bold. Premium fashion for the modern individual. Ethical, sustainable, and undeniably stylish.
            </p>
            <div className="flex gap-4 opacity-50 pt-2">
              {/* Trust Badges placeholder */}
              <div className="h-8 w-12 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">SSL</div>
              <div className="h-8 w-12 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">VISA</div>
              <div className="h-8 w-12 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">MC</div>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-serif text-lg mb-6 uppercase tracking-widest text-brand-500">Shop</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link to="/shop?gender=Men" className="hover:text-white transition-colors">Men's Collection</Link></li>
              <li><Link to="/shop?gender=Women" className="hover:text-white transition-colors">Women's Collection</Link></li>
              <li><Link to="/shop?category=Bags" className="hover:text-white transition-colors">Premium Bags</Link></li>
              <li><Link to="/shop?category=Watches" className="hover:text-white transition-colors">Luxury Watches</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-serif text-lg mb-6 uppercase tracking-widest text-brand-500">Support</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg uppercase tracking-widest text-brand-500">Join the List</h4>
            <p className="text-zinc-400 text-sm">Subscribe to get 15% off your first order and exclusive access to new drops.</p>
            <form className="flex" onSubmit={(e) => { e.preventDefault(); toast.success('Subscribed successfully!'); }}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-zinc-800 text-white px-4 py-3 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-brand-500 text-sm"
                required
              />
              <button 
                type="submit" 
                className="bg-brand-500 text-brand-900 px-6 py-3 rounded-r-md font-medium hover:bg-brand-600 transition-colors uppercase tracking-wider text-sm"
              >
                Join
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} DRESST Fashion. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasShownExitIntent, setHasShownExitIntent] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitIntent) {
        setShowExitIntent(true);
        setHasShownExitIntent(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownExitIntent]);

  return (
    <div className="min-h-screen flex flex-col">
      <ExitIntentPopup isOpen={showExitIntent} onClose={() => setShowExitIntent(false)} />
      <Toaster 
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#111111',
            color: '#fff',
            borderRadius: '100px',
            padding: '12px 24px',
          },
        }}
      />
      <div className="bg-brand-900 text-brand-100 text-center py-2 text-xs font-medium tracking-widest uppercase">
        Free Shipping Nationwide on orders over {formatCurrency(50000)}
      </div>
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
