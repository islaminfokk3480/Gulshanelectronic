import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import PageWrapper from '../components/shared/PageWrapper';

export default function Categories() {
  const { categories, products } = useStore();

  const getCategoryCount = (catId) => products.filter(p => p.category === catId).length;

  return (
    <PageWrapper>
      <main className="pt-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
        <div className="px-4 sm:px-6 py-12" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-6xl mx-auto">
            <motion.h1 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <span style={{ color: 'var(--text-primary)' }}>Product </span>
              <span className="text-gradient">Categories</span>
            </motion.h1>
            <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>Browse our wide range of electronics categories</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={`/products?category=${cat.id}`}
                  className="block"
                >
                  <motion.div
                    className="group p-8 rounded-3xl border h-full flex flex-col justify-between"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                    whileHover={{
                      y: -5,
                      borderColor: 'rgba(16, 185, 129, 0.3)',
                      boxShadow: 'var(--shadow-md), 0 0 20px var(--accent-glow)',
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div>
                      <div className="flex items-start justify-between mb-6">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
                          style={{ borderColor: `${cat.color}25` }}
                        >
                          {cat.icon}
                        </div>
                        <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" style={{ color: 'var(--accent)' }} />
                      </div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{cat.name}</h3>
                      <p className="text-xs mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{cat.description}</p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cat.color }}>
                      {getCategoryCount(cat.id)} Products →
                    </span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}
