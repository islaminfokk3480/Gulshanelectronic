import { motion } from 'framer-motion';
import { Shield, Users, Award, Star } from 'lucide-react';
import StatsSection from '../components/home/StatsSection';
import PageWrapper from '../components/shared/PageWrapper';

export default function About() {
  return (
    <PageWrapper>
      <main className="pt-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
        {/* Header Banner */}
        <div className="px-4 sm:px-6 py-16 text-center" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
                style={{ color: 'var(--accent)', background: 'rgba(var(--accent-rgb),0.08)', border: '1px solid rgba(var(--accent-rgb),0.12)' }}>
                Our Story
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                <span style={{ color: 'var(--text-primary)' }}>About </span>
                <span className="text-gradient">Gulshan Electronics</span>
              </h1>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Karachi's trusted destination for premium smartphones, laptops, smart TVs, home appliances, and accessories.
              </p>
            </motion.div>
          </div>
        </div>

      {/* Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-black mb-6" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}>
              Providing Authenticity & Trust Since 2015
            </h2>
            <div className="space-y-4 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              <p>
                Founded in the heart of Karachi (Gulshan-e-Iqbal), Gulshan Electronics started with a simple vision: to bring genuine, warranty-backed electronics to our customers at the most competitive market prices.
              </p>
              <p>
                Today, we serve thousands of satisfied customers across Karachi and beyond. We are proud authorized retailers of global technology giants like Apple, Samsung, Xiaomi, Sony, ASUS, LG, Haier, and TCL.
              </p>
              <p>
                We do not have complex e-commerce checkouts because we believe in personalized service. Simply click "Buy Now" on any product, and connect directly with our experts on WhatsApp to confirm your order and get it delivered straight to your doorstep.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
              alt="Gulshan Electronics Showroom"
              className="rounded-3xl shadow-premium w-full object-cover"
              style={{ height: '380px' }}
            />
            {/* Glowing orb behind image */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none filter blur-xl -z-10" style={{ background: 'linear-gradient(135deg, rgba(var(--accent-rgb),0.2), transparent)' }} />
          </motion.div>
        </div>

        {/* Stats */}
        <StatsSection />

        {/* Values */}
        <div className="py-12">
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-12" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}>
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Absolute Authenticity', desc: 'We strictly sell 100% genuine products with official local or international brand warranty. No duplicates, no replicas.' },
              { icon: Users, title: 'Customer First Service', desc: 'Our direct WhatsApp ordering system ensures you get personalized advice and answers to any specification questions before you buy.' },
              { icon: Award, title: 'Karachi-wide Delivery', desc: 'Convenient home delivery across Karachi with cash on delivery options, ensuring you receive your gadgets safely and quickly.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="p-6 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(var(--accent-rgb),0.1)' }}>
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      </main>
    </PageWrapper>
  );
}
