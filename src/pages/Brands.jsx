import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import PageWrapper from '../components/shared/PageWrapper';

export default function Brands() {
  const { brands, products } = useStore();
  const getBrandCount = (brandId) => products.filter(p => p.brand === brandId).length;

  return (
    <PageWrapper>
      <main className="pt-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
        <div className="px-4 sm:px-6 py-12" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-6xl mx-auto">
            <motion.h1 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <span style={{ color: 'var(--text-primary)' }}>Our </span>
              <span className="text-gradient">Brands</span>
            </motion.h1>
            <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Authorized dealer of {brands.length}+ premium global brands
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {brands.map((brand, i) => (
              <motion.div key={brand.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                <Link
                  to={`/products?brand=${brand.id}`}
                  className="block"
                >
                  <motion.div
                    className="group flex flex-col items-center gap-3 p-6 rounded-3xl text-center border h-full justify-between"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                    whileHover={{
                      y: -4,
                      borderColor: 'rgba(16, 185, 129, 0.3)',
                      boxShadow: 'var(--shadow-md), 0 0 20px var(--accent-glow)',
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div>
                      <div className="text-5xl mb-2 transition-transform duration-300 group-hover:scale-110">{brand.logo}</div>
                      <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{brand.name}</h3>
                      <p className="text-[11px] leading-relaxed mt-1" style={{ color: 'var(--text-secondary)' }}>{brand.description}</p>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-2.5 py-1 rounded-md inline-block mt-3">
                      {getBrandCount(brand.id)} Products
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
