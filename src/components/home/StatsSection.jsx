import { motion } from 'framer-motion';
import { STATS } from '../../data/initialData';
import { useCountUp } from '../../utils/useCountUp';

function StatCard({ stat, index }) {
  const { count, ref } = useCountUp(stat.value, 1800);

  return (
    <motion.div
      ref={ref}
      className="p-8 rounded-3xl border flex flex-col items-center justify-center text-center space-y-4"
      style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ scale: 1.02, borderColor: 'rgba(16, 185, 129, 0.2)', boxShadow: 'var(--shadow-md)' }}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-accent-light border border-accent">
        {stat.icon}
      </div>
      <div className="space-y-1">
        <p className="text-3xl sm:text-4xl font-black font-display text-gradient">
          {count.toLocaleString()}{stat.suffix}
        </p>
        <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: 'var(--text-secondary)' }}>
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Showroom Milestones
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Why Karachi </span>
            <span className="text-gradient font-black">Trusts Us</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
