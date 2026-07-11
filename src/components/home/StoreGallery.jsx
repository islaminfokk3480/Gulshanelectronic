import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function StoreGallery() {
  const { gallery } = useStore();
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="py-24 px-6 relative" style={{ background: 'var(--bg-primary)' }}>
      {/* Background glowing shape */}
      <div className="absolute bottom-[10%] left-[-10%] w-96 h-96 glowing-orb" style={{ background: 'var(--accent)', opacity: 0.05 }} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full border border-accent">
            Showroom Tour
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span style={{ color: 'var(--text-primary)' }}>Store </span>
            <span className="text-gradient font-black">Gallery</span>
          </h2>
          <p className="max-w-md mx-auto text-xs" style={{ color: 'var(--text-secondary)' }}>
            Take a visual tour inside our high-end electronics showroom in Karachi.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid select-none">
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              className="masonry-item relative group cursor-pointer overflow-hidden rounded-2xl border"
              style={{ borderColor: 'var(--border)' }}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setLightbox(item)}
            >
              {item.type === 'video' ? (
                <video
                  src={item.url}
                  className="w-full object-cover rounded-2xl"
                  muted loop autoPlay playsInline
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=600&q=80'; }}
                />
              )}
              {/* Blur Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 rounded-2xl flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <ZoomIn size={18} className="text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-overlay pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/25 flex items-center justify-center border border-white/15 z-10"
              onClick={() => setLightbox(null)}
            >
              <X size={18} className="text-white" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] w-full mx-4"
            >
              {lightbox.type === 'video' ? (
                <video src={lightbox.url} controls autoPlay className="w-full rounded-2xl" />
              ) : (
                <img src={lightbox.url} alt={lightbox.alt} className="w-full h-auto rounded-2xl object-contain max-h-[85vh]" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
