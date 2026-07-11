import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Instagram, Facebook, Youtube, Zap, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { WHATSAPP_LINK, PHONE_LINK } from '../../utils/whatsapp';

export default function Footer() {
  const { categories, storeInfo } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 filter blur-3xl" style={{ background: 'var(--accent)' }} />
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, var(--accent-2), var(--accent))', boxShadow: '0 8px 24px rgba(var(--accent-rgb),0.2)' }}>
                <Zap size={20} fill="currentColor" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Gulshan <span className="text-gradient font-black">Electronics</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Karachi's premier destination for genuine, warranty-backed electronics. Providing high-end smartphones, computers, displays, and home technologies with direct-to-expert WhatsApp delivery.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Facebook, href: '#', label: 'Facebook', color: '#1877F2', glow: 'rgba(24,119,242,0.2)' },
                { icon: Instagram, href: '#', label: 'Instagram', color: '#E1306C', glow: 'rgba(225,48,108,0.2)' },
                { icon: Youtube, href: '#', label: 'Youtube', color: '#FF0000', glow: 'rgba(255,0,0,0.2)' },
              ].map(({ icon: Icon, href, label, color, glow }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-300"
                  style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                  whileHover={{
                    scale: 1.06,
                    borderColor: color,
                    boxShadow: `0 4px 15px ${glow}`,
                  }}
                  whileTap={{ scale: 0.94 }}
                  aria-label={label}
                >
                  <Icon size={16} style={{ color }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Navigation</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home Store', path: '/' },
                { name: 'Browse Catalog', path: '/products' },
                { name: 'Categories List', path: '/categories' },
                { name: 'Brand Partners', path: '/brands' },
                { name: 'Promo Offers', path: '/offers' },
                { name: 'Showroom Story', path: '/about' },
                { name: 'Support / Contact', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs font-semibold uppercase tracking-wider transition-colors duration-200 hover:text-accent"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Categories</h3>
            <ul className="space-y-3">
              {categories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="text-xs font-semibold uppercase tracking-wider transition-colors duration-200 hover:text-accent flex items-center gap-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span>{cat.icon}</span> {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Showroom Info</h3>
            <ul className="space-y-4">
              <li>
                <a href={PHONE_LINK} className="flex items-start gap-3 text-xs font-semibold uppercase tracking-wider group">
                  <Phone size={14} className="mt-0.5 text-accent shrink-0" />
                  <span style={{ color: 'var(--text-secondary)' }} className="group-hover:text-accent transition-colors">
                    {storeInfo.phone}
                  </span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-xs font-semibold uppercase tracking-wider group">
                  <MessageCircle size={14} className="mt-0.5 text-accent shrink-0" />
                  <span style={{ color: 'var(--text-secondary)' }} className="group-hover:text-accent transition-colors">
                    WhatsApp Order Desk
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-xs font-semibold leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <MapPin size={14} className="mt-0.5 text-accent shrink-0" />
                  <span>{storeInfo.address}</span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-xs font-semibold leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <Clock size={14} className="mt-0.5 text-accent shrink-0" />
                  <div className="space-y-1">
                    <p>Mon–Thu, Sat: {storeInfo.hours.weekdays}</p>
                    <p>Friday: {storeInfo.hours.friday}</p>
                    <p>Sunday: {storeInfo.hours.sunday}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="border-t py-6" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: 'var(--text-muted)' }}>
            © {year} Gulshan Electronics. All rights reserved.
          </p>
          <p className="text-[10px] uppercase font-bold tracking-widest text-accent">
            SHOWROOM DESIGN 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
