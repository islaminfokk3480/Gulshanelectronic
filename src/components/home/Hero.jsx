import { motion } from 'framer-motion';
import { Zap, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINK, PHONE_LINK } from '../../utils/whatsapp';
import { Link } from 'react-router-dom';

import { useCountUp } from '../../utils/useCountUp';

function HeroStatItem({ value, label }) {
  const isK = value.includes('K');
  const num = parseInt(value.replace('K', ''));
  const { count, ref } = useCountUp(num, 2000);

  return (
    <div ref={ref} className="text-center space-y-1">
      <p className="text-2xl sm:text-3xl font-black font-display text-gradient">
        {count.toLocaleString()}{isK ? 'K' : ''}+
      </p>
      <p className="text-[9px] uppercase font-bold tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(to bottom, rgba(var(--accent-rgb), 0.03), transparent)' }} />

      {/* Blur Orbs */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 glowing-orb" style={{ background: 'var(--accent)' }} />
      <div className="absolute bottom-[10%] right-[-15%] w-[450px] h-[450px] glowing-orb" style={{ background: 'var(--accent)' }} />
      <div className="absolute top-[40%] right-[10%] w-80 h-80 glowing-orb" style={{ background: '#3B82F6', opacity: 0.08 }} />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center space-y-12">
        {/* Flag Label */}
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider uppercase"
          style={{
            background: 'var(--bg-card)',
            borderColor: 'var(--border)',
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full" style={{ background: 'var(--accent)', opacity: 0.75 }}></span>
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--accent)' }}></span>
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>Karachi's High-End Showroom</span>
        </motion.div>

        {/* Large Typography Headers */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] font-display uppercase"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span style={{ color: 'var(--text-primary)' }}>Karachi's</span> <br className="sm:hidden" />
            <span className="text-gradient font-black">Premium</span> <br />
            <span style={{ color: 'var(--text-primary)' }}>Electronics Showroom</span>
          </motion.h1>

          <motion.p
            className="text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Explore the latest mobiles, high-performance laptops, smart televisions, accessories, and home appliances. Direct ordering with Karachi-wide home delivery.
          </motion.p>
        </div>

        {/* CTA Actions */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link to="/products" className="btn-premium-primary text-xs uppercase tracking-wider font-semibold w-full sm:w-auto justify-center">
            <Zap size={14} fill="currentColor" /> Shop Catalog
          </Link>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-premium-whatsapp text-xs uppercase tracking-wider font-semibold w-full sm:w-auto justify-center">
            <MessageCircle size={14} fill="currentColor" /> Order via WhatsApp
          </a>
          <a href={PHONE_LINK} className="btn-premium-secondary text-xs uppercase tracking-wider font-semibold w-full sm:w-auto justify-center">
            <Phone size={14} /> Call Showroom
          </a>
        </motion.div>

        {/* Counter Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-8 border-t"
          style={{ borderColor: 'var(--border)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <HeroStatItem value="500" label="Premium Products" />
          <HeroStatItem value="10K" label="Delighted Clients" />
          <HeroStatItem value="50" label="Global Brands" />
          <HeroStatItem value="10" label="Years of Trust" />
        </motion.div>
      </div>

      {/* Parallax Bottom Accent Line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-transparent to-transparent pointer-events-none"
        style={{
          borderBottom: '1px solid var(--border)',
        }}
      />
    </section>
  );
}
