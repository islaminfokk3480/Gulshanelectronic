import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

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
    <div className="flex gap-2 justify-center sm:justify-start">
      {[['DAYS', time.d], ['HRS', time.h], ['MIN', time.m], ['SEC', time.s]].map(([unit, val]) => (
        <div key={unit} className="text-center">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-base bg-black/25 text-white border border-white/5">
            {String(val).padStart(2, '0')}
          </div>
          <div className="text-[8px] font-bold text-white/50 mt-1.5 tracking-wider">{unit}</div>
        </div>
      ))}
    </div>
  );
}

export default function OffersSlider() {
  const { offers } = useStore();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (offers.length === 0) return;
    const id = setInterval(() => setCurrent(i => (i + 1) % offers.length), 6000);
    return () => clearInterval(id);
  }, [offers.length]);

  if (offers.length === 0) return null;

  const offer = offers[current];

  const GRADIENTS = [
    'linear-gradient(135deg, #022c22, #047857)',
    'linear-gradient(135deg, #1e1b4b, #4338ca)',
    'linear-gradient(135deg, #311042, #6b21a8)',
  ];

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Exclusive Deals
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Limited Time </span>
            <span className="text-gradient font-black">Promos</span>
          </h2>
        </div>

        {/* Banner Area */}
        <div className="relative overflow-hidden rounded-3xl min-h-[300px] shadow-premium border border-white/5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="relative p-8 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-10"
              style={{ background: GRADIENTS[current % GRADIENTS.length] }}
              initial={{ opacity: 0, x: 50, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              {/* Background Shapes */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-white/[0.03] filter blur-xl" />
                <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 rounded-full bg-black/20 filter blur-xl" />
              </div>

              {/* Info Left */}
              <div className="relative z-10 text-center sm:text-left space-y-5">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-black text-sm uppercase tracking-wider border border-white/15">
                  {offer.discount}
                </span>
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight uppercase tracking-tight">{offer.title}</h3>
                  <p className="text-sm text-white/70 max-w-md">{offer.subtitle}</p>
                </div>
                <Link
                  to={`/products?category=${offer.category}`}
                  className="inline-flex items-center gap-2 bg-white text-gray-950 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl hover:bg-gray-150 transition-all shadow-md"
                >
                  Shop Promo <ArrowRight size={14} />
                </Link>
              </div>

              {/* Countdown Right */}
              <div className="relative z-10 text-center sm:text-right space-y-3 shrink-0">
                <div className="flex items-center justify-center sm:justify-end gap-2 text-white/50 text-xs font-bold uppercase tracking-wider">
                  <Clock size={13} /> Time Remaining
                </div>
                <Countdown expiresAt={offer.expiresAt} />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-1.5">
            <button
              onClick={() => setCurrent(i => (i === 0 ? offers.length - 1 : i - 1))}
              className="w-8 h-8 rounded-lg bg-black/10 hover:bg-black/25 text-white flex items-center justify-center border border-white/5"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrent(i => (i + 1) % offers.length)}
              className="w-8 h-8 rounded-lg bg-black/10 hover:bg-black/25 text-white flex items-center justify-center border border-white/5"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
