import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useSiteConfig } from "../hooks/useSiteConfig";
import { ShoppingCart, User, Menu, X, LogIn } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { user, login, logout, isAdmin } = useAuth();
  const { items } = useCart();
  const { config } = useSiteConfig();
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const nameParts = config.siteName.split(' ');
  const firstName = nameParts[0];
  const restName = nameParts.slice(1).join(' ');

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass h-16 rounded-full px-8">
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter">
          {firstName}<span style={{ color: config.accentColor || '#f97316' }}>{restName}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest opacity-70">
          <Link to="/shop" className="hover:opacity-100 transition-opacity">Shop</Link>
          <Link to="/blog" className="hover:opacity-100 transition-opacity">Blog</Link>
          <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
          {isAdmin && (
            <Link to="/admin" className="text-orange-400 hover:text-orange-300 transition-colors">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/checkout" className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <button onClick={logout} className="flex items-center gap-2 p-1 pl-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
              <span className="text-xs font-medium hidden lg:block">{user.displayName?.split(' ')[0]}</span>
              <img src={user.photoURL || ""} alt="" className="w-8 h-8 rounded-full border border-white/20" />
            </button>
          ) : (
            <button onClick={login} className="flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-200 transition-all">
              <LogIn size={16} />
              Login
            </button>
          )}

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-white/10 rounded-full">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-24 left-6 right-6 p-8 glass rounded-3xl flex flex-col gap-6 text-center"
          >
            <Link to="/shop" onClick={() => setIsOpen(false)} className="text-xl font-display uppercase tracking-widest">Shop</Link>
            <Link to="/blog" onClick={() => setIsOpen(false)} className="text-xl font-display uppercase tracking-widest">Blog</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="text-xl font-display uppercase tracking-widest">Contact</Link>
            {isAdmin && (
              <Link to="/admin" onClick={() => setIsOpen(false)} className="text-xl font-display uppercase tracking-widest text-orange-400">Admin</Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
