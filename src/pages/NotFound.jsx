import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-16 px-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-md w-full text-center space-y-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.8 }}
        >
          {/* Animated Glow Logo */}
          <div className="w-28 h-28 mx-auto rounded-3xl flex items-center justify-center text-5xl mb-6"
            style={{
              background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
              boxShadow: '0 0 50px rgba(var(--accent-rgb),0.3)',
            }}
          >
            ⚠️
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <h1 className="font-display font-black text-6xl text-gradient" style={{ fontFamily: 'Outfit, sans-serif' }}>404</h1>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Page Not Found</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 justify-center pt-4"
        >
          <Link to="/" className="btn-primary justify-center">
            <Home size={16} /> Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary justify-center"
          >
            <ArrowLeft size={16} /> Go Back
          </button>
        </motion.div>
      </div>
    </main>
  );
}
