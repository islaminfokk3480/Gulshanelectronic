import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/initialData';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Customer </span>
            <span className="text-gradient font-black">Testimonials</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="p-8 sm:p-12 rounded-3xl border text-center space-y-8 relative overflow-hidden"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              {/* Quote Mark */}
              <div className="absolute top-6 left-6 opacity-[0.03] pointer-events-none">
                <Quote size={80} style={{ color: 'var(--accent)' }} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="text-base sm:text-lg italic leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                "{TESTIMONIALS[current].text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md text-sm"
                  style={{ background: 'linear-gradient(135deg, var(--accent-2), var(--accent))' }}
                >
                  {TESTIMONIALS[current].avatar}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm leading-tight" style={{ color: 'var(--text-primary)' }}>{TESTIMONIALS[current].name}</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-accent">{TESTIMONIALS[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => setCurrent(i => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))}
              className="w-9 h-9 rounded-lg bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 flex items-center justify-center border"
              style={{ borderColor: 'var(--border)' }}
            >
              <ChevronLeft size={16} style={{ color: 'var(--text-primary)' }} />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: i === current ? '24px' : '6px', background: i === current ? 'var(--accent)' : 'var(--border)' }}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent(i => (i + 1) % TESTIMONIALS.length)}
              className="w-9 h-9 rounded-lg bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 flex items-center justify-center border"
              style={{ borderColor: 'var(--border)' }}
            >
              <ChevronRight size={16} style={{ color: 'var(--text-primary)' }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
