import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { ArrowRight } from 'lucide-react';

export default function FeaturedCategories() {
  const { categories, products } = useStore();

  const getCount = (catId) => products.filter(p => p.category === catId).length;

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-secondary)' }}>
      {/* Accent Background Glow */}
      <div className="absolute top-0 right-10 w-96 h-96 glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Catalog Divisions
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Shop by </span>
            <span className="text-gradient font-black">Category</span>
          </h2>
          <p className="max-w-md mx-auto text-xs" style={{ color: 'var(--text-secondary)' }}>
            Direct access to premium smartphones, computers, displays, and home technologies.
          </p>
        </div>

        {/* Bento/Square Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="block"
              >
                <motion.div
                  className="group flex flex-col items-center justify-between p-6 rounded-3xl text-center min-h-[170px] border relative overflow-hidden transition-colors duration-300"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                  whileHover={{
                    y: -5,
                    borderColor: 'rgba(16, 185, 129, 0.3)',
                    boxShadow: 'var(--shadow-md), 0 0 20px var(--accent-glow)',
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  {/* Icon Container */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04] transition-all duration-300 group-hover:scale-110"
                    style={{
                      borderColor: `${cat.color}25`,
                    }}
                  >
                    {cat.icon}
                  </div>

                  {/* Name & Count */}
                  <div className="space-y-1 mt-3">
                    <p className="text-xs font-bold uppercase tracking-wider group-hover:text-accent transition-colors" style={{ color: 'var(--text-primary)' }}>
                      {cat.name}
                    </p>
                    <p className="text-[9px] font-black tracking-widest text-accent bg-accent-light px-2.5 py-1 rounded-md inline-block">
                      {getCount(cat.id)} ITEMS
                    </p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Links */}
        <div className="text-center">
          <Link to="/categories" className="btn-premium-secondary text-xs uppercase tracking-wider">
            All Categories <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
