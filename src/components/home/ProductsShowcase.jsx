import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../products/ProductCard';
import ProductModal from '../products/ProductModal';

export default function ProductsShowcase() {
  const { products, newArrivals, bestSellers, featuredProducts } = useStore();
  const [activeTab, setActiveTab] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const TABS = [
    { id: 'featured', label: 'Featured Showroom', icon: '⭐', products: featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4) },
    { id: 'new', label: 'New Arrivals', icon: '🆕', products: newArrivals.length > 0 ? newArrivals : products.slice(0, 6) },
    { id: 'popular', label: 'Top Selling', icon: '🔥', products: bestSellers.length > 0 ? bestSellers : products.slice(0, 6) },
  ];

  const currentProducts = TABS.find(t => t.id === activeTab)?.products || [];

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
              Curated Picks
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span style={{ color: 'var(--text-primary)' }}>Featured </span>
              <span className="text-gradient font-black">Collection</span>
            </h2>
          </div>
          <Link to="/products" className="btn-premium-secondary text-xs uppercase tracking-wider shrink-0 self-start md:self-auto">
            View All Catalog <ArrowRight size={14} />
          </Link>
        </div>

        {/* Tab Headers */}
        <div className="flex gap-2 border-b overflow-x-auto pb-4" style={{ borderColor: 'var(--border)' }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                style={{
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-secondary)' : 'transparent',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeShowcaseTab"
                    className="absolute inset-0 rounded-xl bg-accent-light -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {tab.icon} {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Showcases Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {currentProducts.slice(0, 8).map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onQuickView={setSelectedProduct}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal Details Dialog */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
