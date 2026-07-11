import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Animated Orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.4) 0%, transparent 70%)' }}
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.3) 0%, transparent 70%)' }}
            />
          </div>

          {/* Logo */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Icon */}
            <motion.div
              className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl relative"
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                boxShadow: '0 0 60px rgba(var(--accent-rgb),0.5)',
              }}
              animate={{ boxShadow: ['0 0 30px rgba(var(--accent-rgb),0.3)', '0 0 60px rgba(var(--accent-rgb),0.7)', '0 0 30px rgba(var(--accent-rgb),0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ⚡
            </motion.div>

            {/* Brand Name */}
            <div className="text-center">
              <motion.h1
                className="font-display font-black text-4xl tracking-tight"
                style={{ fontFamily: 'Outfit, sans-serif' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-white">Gulshan </span>
                <span className="text-gradient">Electronics</span>
              </motion.h1>
              <motion.p
                className="text-sm mt-1"
                style={{ color: '#6B7280' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Karachi's Premium Electronics Store
              </motion.p>
            </div>

            {/* Progress Bar */}
            <motion.div
              className="w-48 h-1 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
