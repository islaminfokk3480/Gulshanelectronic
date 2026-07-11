import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Send, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { generateEnquiryMessage, PHONE_LINK } from '../utils/whatsapp';

export default function Contact() {
  const { storeInfo } = useStore();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && message) {
      const text = `Assalam-o-Alaikum,\n\nName: ${name}\nMessage: ${message}`;
      window.open(generateEnquiryMessage(text), '_blank');
      setName('');
      setMessage('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <main className="pt-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="px-4 sm:px-6 py-12 text-center" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-3xl mx-auto">
          <motion.h1 className="section-title" style={{ fontFamily: 'Outfit, sans-serif' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ color: 'var(--text-primary)' }}>Contact </span>
            <span className="text-gradient">Us</span>
          </motion.h1>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Get in touch with Gulshan Electronics. We're here to assist you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Card & Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-black mb-4" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}>
                How to Order & Enquire
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                You can reach us through multiple channels. For the fastest response, click the WhatsApp button or call us directly. Our store hours and location in Gulshan-e-Iqbal are detailed below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: MapPin, title: 'Store Location', content: storeInfo.address, color: 'var(--accent)' },
                { icon: Phone, title: 'Call Us Directly', content: storeInfo.phone, color: '#3B82F6', href: PHONE_LINK },
                { icon: MessageCircle, title: 'WhatsApp ordering', content: 'Chat with our experts', color: '#25D366', href: `https://wa.me/${storeInfo.whatsapp}` },
                { icon: Mail, title: 'E-mail Enquiries', content: 'info@gulshanelectronics.com', color: '#EC4899' },
              ].map(({ icon: Icon, title, content, color, href }) => {
                const CardWrap = href ? 'a' : 'div';
                return (
                  <motion.div
                    key={title}
                    className="p-5 rounded-2xl flex gap-4 transition-all duration-300 hover:scale-[1.02]"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    whileHover={{ border: `1px solid ${color}40`, boxShadow: `0 10px 20px ${color}10` }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p className="font-bold text-xs" style={{ color: 'var(--text-primary)' }}>{title}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-xs hover:text-accent transition-colors" style={{ color: 'var(--text-muted)' }}>
                          {content}
                        </a>
                      ) : (
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{content}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Map Frame */}
            <div className="rounded-3xl overflow-hidden shadow-premium" style={{ border: '1px solid var(--border)', height: '260px' }}>
              <iframe
                title="Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.049870524963!2d67.07714!3d24.91839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e7a4ccfbcef%3A0x5e5be66e73f6ef14!2sGulshan-e-Iqbal%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
          >
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}>
              Send an Enquiry
            </h3>
            <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
              Fill out this form, and we'll instantly redirect you to WhatsApp with your details.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Message / Inquiry</label>
                <textarea
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Specify the product you are interested in or ask any question..."
                  rows={5}
                  className="input-field resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full btn-whatsapp justify-center py-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <>
                    <Check size={18} /> Redirecting to WhatsApp...
                  </>
                ) : (
                  <>
                    Send Message via WhatsApp <Send size={14} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
