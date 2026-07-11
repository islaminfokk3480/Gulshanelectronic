import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Sun, Moon, Phone, Zap, Heart } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useStore } from '../../context/StoreContext';
import { PHONE_LINK } from '../../utils/whatsapp';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Categories', path: '/categories' },
  { name: 'Brands', path: '/brands' },
  { name: 'Offers', path: '/offers' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { theme, toggleTheme, isDark } = useTheme();
  const { products, wishlist } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  useEffect(() => {
    if (searchQuery.length > 1) {
      const q = searchQuery.toLowerCase();
      const results = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      ).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, products]);

  const handleSearchSelect = (product) => {
    navigate(`/products?id=${product.id}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <ScrollProgressBar />

      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4 pointer-events-none"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div
          className={`max-w-6xl mx-auto rounded-2xl pointer-events-auto transition-all duration-500 ${
            scrolled
              ? 'premium-glass shadow-lg border-[rgba(var(--accent-rgb),0.1)] py-2'
              : 'bg-transparent py-4 border-b border-transparent'
          }`}
        >
          <div className="flex items-center justify-between px-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <motion.div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}
                whileHover={{ scale: 1.08, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap size={18} fill="currentColor" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  Gulshan <span className="text-gradient font-black">Electronics</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest font-semibold text-accent -mt-1">SHOWROOM</span>
              </div>
            </Link>

            {/* Desktop Navbar Links */}
            <div className="hidden lg:flex items-center gap-1 bg-black/[0.02] dark:bg-white/[0.02] p-1.5 rounded-full border border-black/[0.03] dark:border-white/[0.03]">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--text-secondary)' }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavLink"
                        className="absolute inset-0 rounded-full bg-accent-light dark:bg-accent-light -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-2">
               {/* Search Toggle */}
              <motion.button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
                whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
                whileTap={{ scale: 0.95 }}
                aria-label="Search Catalog"
              >
                <Search size={16} style={{ color: 'var(--text-primary)' }} />
              </motion.button>

              {/* Wishlist Link */}
              <Link to="/products?wishlist=true">
                <motion.button
                  className="w-10 h-10 rounded-xl flex items-center justify-center relative transition-all bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
                  whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Wishlist"
                >
                  <Heart size={15} style={{ color: 'var(--text-primary)' }} />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] font-black flex items-center justify-center border border-white dark:border-black shadow-sm">
                      {wishlist.length}
                    </span>
                  )}
                </motion.button>
              </Link>

              {/* Call Icon */}
              <motion.a
                href={PHONE_LINK}
                className="w-10 h-10 rounded-xl hidden sm:flex items-center justify-center transition-all bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
                whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
                whileTap={{ scale: 0.95 }}
                aria-label="Call Store"
              >
                <Phone size={15} style={{ color: 'var(--text-primary)' }} />
              </motion.a>

              {/* Theme Toggle (cycles Dark → Light → Orange → Blue) */}
              <motion.button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04] relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Theme: ${theme}`}
                title={`Theme: ${theme}`}
              >
                <span className="w-3.5 h-3.5 rounded-full" style={{ background: 'var(--accent)' }} />
              </motion.button>

              {/* Mobile Drawer Trigger */}
              <motion.button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={16} style={{ color: 'var(--text-primary)' }} /> : <Menu size={16} style={{ color: 'var(--text-primary)' }} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Search Panel Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="max-w-2xl mx-auto mt-3 rounded-2xl overflow-hidden premium-glass border border-[rgba(var(--accent-rgb),0.1)] pointer-events-auto p-4 shadow-2xl"
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Type product name, brand, or category..."
                  className="input-premium pl-11"
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-full">
                    <X size={12} style={{ color: 'var(--text-muted)' }} />
                  </button>
                )}
              </div>

              {/* Search Suggestions */}
              {searchResults.length > 0 && (
                <motion.div
                  className="mt-3 divide-y divide-black/[0.03] dark:divide-white/[0.03] overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {searchResults.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handleSearchSelect(p)}
                      className="w-full flex items-center gap-4 py-3 px-3 hover:bg-accent-light transition-colors text-left rounded-xl mt-1 first:mt-0"
                    >
                      <img src={p.images[0]} alt="" className="w-11 h-11 rounded-lg object-cover border border-black/[0.04] dark:border-white/[0.04]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-accent">{p.brand}</p>
                        <p className="text-sm font-semibold truncate leading-tight" style={{ color: 'var(--text-primary)' }}>{p.name}</p>
                      </div>
                      <p className="text-sm font-black shrink-0 text-gradient">Rs {p.price.toLocaleString()}</p>
                    </button>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="lg:hidden mt-3 max-w-lg mx-auto rounded-2xl overflow-hidden premium-glass border border-[rgba(var(--accent-rgb),0.1)] pointer-events-auto shadow-2xl p-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-1.5">
                 {NAV_LINKS.map((link, i) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        to={link.path}
                        className={`block px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                          isActive
                            ? 'bg-accent-light text-accent border-l-2 border-accent'
                            : 'hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                        style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
                {/* Mobile Extra Actions */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: NAV_LINKS.length * 0.04 }}
                  className="flex gap-2 p-2 mt-1"
                >
                  <Link to="/products?wishlist=true" className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-500/10 text-red-500 border border-red-500/20">
                    <Heart size={14} className="fill-red-500" /> Wishlist ({wishlist.length})
                  </Link>
                  <button onClick={toggleTheme} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10" style={{ color: 'var(--text-primary)' }}>
                    {isDark ? <Sun size={14} className="text-amber-500" /> : <Moon size={14} className="text-accent" />} Theme
                  </button>
                </motion.div>
                <div className="pt-3 mt-2 border-t flex justify-between items-center px-5" style={{ borderColor: 'var(--border)' }}>
                  <a href={PHONE_LINK} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                    <Phone size={13} /> {PHONE_LINK.replace('tel:', '')}
                  </a>
                  <span className="text-[10px] uppercase font-semibold text-gray-500">Gulshan Electronics</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 h-[2.5px] z-[60] transition-all duration-100 ease-out"
      style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(var(--accent-rgb),0.7)', background: 'linear-gradient(90deg, var(--accent), rgba(var(--accent-rgb),0.6))' }}
    />
  );
}
