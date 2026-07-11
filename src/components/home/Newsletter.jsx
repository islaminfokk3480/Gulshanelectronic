import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-[10%] w-80 h-80 rounded-full opacity-5 filter blur-3xl" style={{ background: 'var(--accent)' }} />
        <div className="absolute bottom-0 right-[15%] w-96 h-96 rounded-full opacity-5 filter blur-3xl" style={{ background: '#3B82F6' }} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          className="p-8 sm:p-14 rounded-3xl text-center premium-glass"
          style={{ borderColor: 'var(--border)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
              Showroom Newsletter
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span style={{ color: 'var(--text-primary)' }}>Join the </span>
              <span className="text-gradient font-black">Club</span>
            </h2>
            <p className="max-w-md mx-auto text-xs" style={{ color: 'var(--text-secondary)' }}>
              Subscribe to receive curated notifications about flash discounts, product reviews, and exclusive showroom offerings.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mt-10">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your professional email address"
              required
              className="input-premium flex-1"
            />
            <motion.button
              type="submit"
              className="btn-premium-primary justify-center sm:w-auto shrink-0"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? (
                <>
                  <Check size={15} /> Subscribed
                </>
              ) : (
                <>
                  Subscribe <Send size={13} fill="currentColor" />
                </>
              )}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
