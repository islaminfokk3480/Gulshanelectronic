import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

function Countdown({ expiresAt }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = new Date(expiresAt) - Date.now();
      if (diff <= 0) return setTime({ d: 0, h: 0, m: 0, s: 0 });
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

  return (
    <div className="flex gap-2 flex-wrap">
      {[['Days', time.d], ['Hours', time.h], ['Mins', time.m], ['Secs', time.s]].map(([unit, val]) => (
        <div key={unit} className="text-center">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl bg-black/20 text-white">
            {String(val).padStart(2, '0')}
          </div>
          <div className="text-xs text-white/60 mt-1">{unit}</div>
        </div>
      ))}
    </div>
  );
}

const GRADIENTS = [
  'linear-gradient(135deg, rgba(var(--accent-rgb),0.6), var(--accent))',
  'linear-gradient(135deg, #1e3a8a, #3B82F6)',
  'linear-gradient(135deg, #4c1d95, #8B5CF6)',
];

export default function Offers() {
  const { offers } = useStore();

  return (
    <main className="pt-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="px-4 sm:px-6 py-12" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.h1 className="section-title" style={{ fontFamily: 'Outfit, sans-serif' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ color: 'var(--text-primary)' }}>Special </span>
            <span className="text-gradient">Offers</span>
          </motion.h1>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Limited time deals — Grab them before they expire!</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {offers.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">🎁</div>
            <h3 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>No Active Offers</h3>
            <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Check back soon for amazing deals!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.id}
                className="relative overflow-hidden rounded-3xl p-8"
                style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Decoration */}
                <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-white/5" />
                <div className="absolute -left-4 -bottom-8 w-32 h-32 rounded-full bg-white/5" />

                <div className="relative z-10">
                  <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-white font-black text-2xl mb-4">
                    {offer.discount}
                  </div>
                  <h3 className="text-3xl font-black text-white mb-2">{offer.title}</h3>
                  <p className="text-white/80 mb-6">{offer.subtitle}</p>

                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-white/70 text-sm mb-3">
                      <Clock size={14} /> Offer ends in:
                    </div>
                    <Countdown expiresAt={offer.expiresAt} />
                  </div>

                  <Link
                    to={`/products?category=${offer.category}`}
                    className="inline-flex items-center gap-2 bg-white font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                    style={{ color: '#111827' }}
                  >
                    Shop Now <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
