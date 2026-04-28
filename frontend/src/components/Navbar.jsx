import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed w-full z-50 glossy-card py-4 px-6 md:px-12 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-cream"
      >
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden shadow-md border-2 border-forest/20">
            <img src="/logo.jpg" alt="Yummy Bites Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-forest leading-none tracking-wide">Yummy Bites</h1>
            <span className="text-[10px] md:text-xs text-caramel font-semibold uppercase tracking-widest">Nutriment</span>
          </div>
        </Link>
        
        <div className="hidden md:flex gap-8 items-center font-semibold text-choco/80">
          <a href="#featured" className="hover:text-caramel transition-colors">Treats</a>
          <a href="#story" className="hover:text-caramel transition-colors">Our Story</a>
          <a href="#visit" className="hover:text-caramel transition-colors">Visit Bakery</a>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#featured"
            className="bg-forest text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            Order Now
          </motion.a>
        </div>

        <button 
          className="md:hidden text-forest p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-md border-2 border-forest/20">
                  <img src="/logo.jpg" alt="Yummy Bites Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-forest leading-none tracking-wide">Yummy Bites</h1>
                </div>
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-choco p-2 bg-cream rounded-full"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col gap-8 text-2xl font-bold text-choco/80 px-4">
              <a href="#featured" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-caramel transition-colors">Treats</a>
              <a href="#story" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-caramel transition-colors">Our Story</a>
              <a href="#visit" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-caramel transition-colors">Visit Bakery</a>
            </div>

            <div className="mt-auto pb-8">
              <a 
                href="#featured"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-forest text-white w-full py-4 rounded-full shadow-lg flex justify-center items-center gap-2 text-lg font-bold"
              >
                <ShoppingBag size={20} />
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}