import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { WHATSAPP_LINK, PHONE_LINK } from '../../utils/whatsapp';

export default function MapSection() {
  const { storeInfo } = useStore();

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Showroom Location
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Find Our </span>
            <span className="text-gradient font-black">Store</span>
          </h2>
        </div>

        {/* Contact/Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Info cards */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Showroom Address', content: storeInfo.address, color: 'var(--accent)' },
              { icon: Phone, title: 'Direct Call Desk', content: storeInfo.phone, color: '#3B82F6', href: PHONE_LINK },
              { icon: Clock, title: 'Store Timing', content: `Mon–Thu, Sat: ${storeInfo.hours.weekdays}\nFriday: ${storeInfo.hours.friday}`, color: '#F59E0B' },
            ].map(({ icon: Icon, title, content, color, href }) => (
              <motion.div
                key={title}
                className="p-6 rounded-2xl flex gap-4 border"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01, borderColor: 'rgba(16, 185, 129, 0.2)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: color === 'var(--accent)' ? 'rgba(var(--accent-rgb),0.08)' : `${color}08` }}>
                  <Icon size={18} style={{ color: color === 'var(--accent)' ? 'var(--accent)' : color }} />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xs" style={{ color: 'var(--text-primary)' }}>{title}</p>
                  {href ? (
                    <a href={href} className="text-xs font-semibold hover:text-accent transition-colors" style={{ color: 'var(--text-secondary)' }}>{content}</a>
                  ) : (
                    <p className="text-xs whitespace-pre-line leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{content}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* WhatsApp CTA Link */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium-whatsapp justify-center py-4 rounded-2xl w-full"
            >
              <MessageCircle size={18} fill="currentColor" /> Chat on WhatsApp
            </a>
          </div>

          {/* Google Map Frame */}
          <motion.div
            className="lg:col-span-2 rounded-2xl overflow-hidden border shadow-premium"
            style={{ borderColor: 'var(--border)', minHeight: '380px' }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              title="Google Map Showroom Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.049870524963!2d67.07714!3d24.91839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e7a4ccfbcef%3A0x5e5be66e73f6ef14!2sGulshan-e-Iqbal%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen=""
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
