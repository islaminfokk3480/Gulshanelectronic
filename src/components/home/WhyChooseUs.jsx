import { motion } from 'framer-motion';
import { Shield, Truck, Star, Headphones, Award, Zap } from 'lucide-react';

const REASONS = [
  { icon: Shield, title: 'Absolute Authenticity', desc: 'All smartphones, computers, and home appliances are 100% original, imported directly from official brand manufacturers with local warranty stamps.', color: 'var(--accent)', colSpan: 'md:col-span-2' },
  { icon: Zap, title: 'Same-Day Dispatch', desc: 'Get rapid delivery in Karachi, complete with package inspection option prior to payment.', color: '#3B82F6', colSpan: 'md:col-span-1' },
  { icon: Star, title: 'Competitive Pricing', desc: 'Guaranteed price matching against local distributors, paired with seasonal promotions.', color: '#F59E0B', colSpan: 'md:col-span-1' },
  { icon: Headphones, title: 'Direct Expert Chat', desc: 'Communicate directly with our technical experts over WhatsApp. Ask for specific stock specs, configuration advice, and product videos before completing your purchase.', color: '#8B5CF6', colSpan: 'md:col-span-2' },
  { icon: Award, title: 'Premium Showroom Guarantee', desc: 'A decade of brick-and-mortar showroom presence in Gulshan-e-Iqbal, offering post-purchase support.', color: '#EF4444', colSpan: 'md:col-span-3' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Background Decor */}
      <div className="absolute top-[10%] left-[-5%] w-80 h-80 glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Showroom Virtues
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Why Buy From </span>
            <span className="text-gradient font-black">Gulshan Electronics</span>
          </h2>
          <p className="max-w-md mx-auto text-xs" style={{ color: 'var(--text-secondary)' }}>
            We've set standard-setting benchmarks for trust, delivery speed, and customer assistance.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                className={`p-8 rounded-3xl border flex flex-col justify-between space-y-6 group transition-all duration-300 ${reason.colSpan}`}
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                whileHover={{ scale: 1.01, borderColor: 'rgba(16, 185, 129, 0.2)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-108"
                    style={{ background: `${reason.color}08`, border: `1px solid ${reason.color}15` }}
                  >
                    <Icon size={22} style={{ color: reason.color }} />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    {reason.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {reason.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
