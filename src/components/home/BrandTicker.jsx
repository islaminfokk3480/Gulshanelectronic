import { motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';

export default function BrandTicker() {
  const { brands } = useStore();
  const doubled = [...brands, ...brands, ...brands];

  return (
    <section className="py-16 overflow-hidden border-y" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6 mb-8 text-center space-y-2">
        <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Authorized Partner</span>
        <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          Authorized Showroom of Premium Brands
        </h3>
      </div>

      <div className="relative flex select-none pointer-events-none">
        {/* Shadow overlays */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-100 dark:from-[#05070C] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-100 dark:from-[#05070C] to-transparent z-10" />

        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((brand, i) => (
            <div
              key={`${brand.id}-${i}`}
              className="flex items-center gap-3.5 px-6 py-4 rounded-2xl border"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                minWidth: '150px',
              }}
            >
              <span className="text-2xl">{brand.logo}</span>
              <span className="font-display font-bold text-xs uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
