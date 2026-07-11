import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Heart, Share2, Star, ChevronLeft, ChevronRight,
  Zap, MessageCircle, Check, Video, ExternalLink, Package, ListChecks,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { generateBuyNowMessage, generateEnquiryMessage } from '../../utils/whatsapp';
import { staggerContainer, staggerItem } from '../../utils/animations';

const BADGE_CONFIG = {
  new: { label: 'NEW ARRIVAL', bg: 'linear-gradient(135deg, var(--accent), var(--accent-2))' },
  sale: { label: 'ON SALE', bg: 'linear-gradient(135deg, #EF4444, #DC2626)' },
  popular: { label: 'BEST SELLER', bg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
  featured: { label: 'FEATURED', bg: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
};

export default function ProductModal({ product, onClose }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [tab, setTab] = useState('specs'); // 'specs' | 'features'
  const wishlisted = isWishlisted(product.id);

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : null;

  const allImages = product.images || [];
  const hasVideo = !!product.video;
  const hasFeatures = product.features?.length > 0;
  const hasSpecs = product.specifications?.length > 0;

  const handleBuyNow = () => window.open(generateBuyNowMessage(product), '_blank');
  const handleEnquiry = () => window.open(
    generateEnquiryMessage(`Assalam-o-Alaikum,\n\nI want to enquire about:\n\n${product.name}\n\nPlease share more details.`),
    '_blank'
  );

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const prevImg = () => setActiveImg(i => i === 0 ? allImages.length - 1 : i - 1);
  const nextImg = () => setActiveImg(i => i === allImages.length - 1 ? 0 : i + 1);

  return (
    <motion.div
      className="modal-overlay select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="rounded-3xl overflow-hidden w-full border"
        style={{
          maxWidth: '900px',
          maxHeight: '92vh',
          background: 'var(--bg-primary)',
          borderColor: 'var(--border)',
          display: 'flex',
          flexDirection: 'column',
        }}
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 30 }}
        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 flex-1 overflow-hidden" style={{ minHeight: 0 }}>

          {/* ── Left: Gallery ─────────────────────────────────────── */}
          <div className="relative flex flex-col border-b md:border-b-0 md:border-r overflow-hidden" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 left-4 z-20 w-8 h-8 rounded-xl flex items-center justify-center border backdrop-blur-md transition-colors"
              style={{ background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <X size={15} className="text-white" />
            </button>

            {/* Video toggle */}
            {hasVideo && (
              <button
                onClick={() => setShowVideo(!showVideo)}
                className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white border border-white/20 backdrop-blur-md transition-colors hover:bg-white/10"
                style={{ background: showVideo ? 'rgba(var(--accent-rgb),0.7)' : 'rgba(0,0,0,0.4)' }}
              >
                <Video size={11} /> {showVideo ? 'Photos' : 'Video'}
              </button>
            )}

            {/* Main image / video */}
            <div className="relative overflow-hidden flex-1 flex items-center justify-center" style={{ minHeight: '280px', maxHeight: '380px' }}>
              {showVideo && hasVideo ? (
                <motion.div
                  className="w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {product.video?.includes('youtube.com') || product.video?.includes('youtu.be') ? (
                    <iframe
                      src={product.video}
                      className="w-full h-full"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      style={{ minHeight: '280px' }}
                    />
                  ) : (
                    <video
                      src={product.video}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                      style={{ minHeight: '280px' }}
                    />
                  )}
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={allImages[activeImg]}
                    alt={product.name}
                    className="w-full object-contain"
                    style={{ maxHeight: '380px' }}
                    initial={{ opacity: 0, scale: 1.04, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.96, x: -20 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=600&q=80'; }}
                  />
                </AnimatePresence>
              )}

              {/* Prev / Next */}
              {allImages.length > 1 && !showVideo && (
                <>
                  <button
                    onClick={prevImg}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center border backdrop-blur-md opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(0,0,0,0.35)', borderColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <ChevronLeft size={15} className="text-white" />
                  </button>
                  <button
                    onClick={nextImg}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center border backdrop-blur-md opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(0,0,0,0.35)', borderColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <ChevronRight size={15} className="text-white" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto" style={{ borderTop: '1px solid var(--border)' }}>
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveImg(i); setShowVideo(false); }}
                    className="shrink-0 w-14 h-14 rounded-xl overflow-hidden border-2 transition-all"
                    style={{ borderColor: i === activeImg ? 'var(--accent)' : 'transparent', opacity: i === activeImg ? 1 : 0.6 }}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Details ──────────────────────────────────── */}
          <div className="flex flex-col overflow-y-auto" style={{ maxHeight: '92vh' }}>
            <div className="p-5 sm:p-7 space-y-5 flex-1">
              {/* Badges + actions */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {product.badges?.map(b => (
                    BADGE_CONFIG[b] && (
                      <span key={b} className="badge" style={{ background: BADGE_CONFIG[b].bg }}>
                        {BADGE_CONFIG[b].label}
                      </span>
                    )
                  ))}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <motion.button
                    onClick={() => toggleWishlist(product.id)}
                    className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all"
                    style={{
                      background: wishlisted ? 'rgba(239,68,68,0.1)' : 'var(--bg-secondary)',
                      borderColor: wishlisted ? '#EF4444' : 'var(--border)',
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Heart size={15} className={wishlisted ? 'fill-red-500 text-red-500' : ''} style={{ color: wishlisted ? undefined : 'var(--text-muted)' }} />
                  </motion.button>
                  <motion.button
                    onClick={handleShare}
                    className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all"
                    style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    {copied ? <Check size={15} className="text-accent" /> : <Share2 size={15} style={{ color: 'var(--text-muted)' }} />}
                  </motion.button>
                </div>
              </div>

              {/* Title */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">{product.brand}</p>
                <h2 className="text-lg sm:text-xl font-black font-display leading-tight" style={{ color: 'var(--text-primary)' }}>
                  {product.name}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={12} className={i <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3">
                <span className="text-2xl font-black text-gradient">
                  Rs {(product.discountPrice || product.price)?.toLocaleString()}
                </span>
                {product.discountPrice && (
                  <>
                    <span className="text-base line-through" style={{ color: 'var(--text-muted)' }}>
                      Rs {product.price?.toLocaleString()}
                    </span>
                    <span className="badge badge-sale">{discount}% OFF</span>
                  </>
                )}
              </div>

              {/* Stock status */}
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-accent' : 'bg-red-500'}`} />
                <span className="text-xs font-bold" style={{ color: product.inStock ? 'var(--accent)' : '#EF4444' }}>
                  {product.inStock ? 'In Stock — Ready to Ship' : 'Out of Stock'}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {product.description}
              </p>

              {/* Tabs: Specs / Features */}
              {(hasSpecs || hasFeatures) && (
                <div>
                  <div className="flex gap-1.5 mb-4">
                    {hasSpecs && (
                      <button
                        onClick={() => setTab('specs')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${tab === 'specs' ? 'tab-active' : 'tab-inactive'}`}
                      >
                        <Package size={11} /> Specs
                      </button>
                    )}
                    {hasFeatures && (
                      <button
                        onClick={() => setTab('features')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${tab === 'features' ? 'tab-active' : 'tab-inactive'}`}
                      >
                        <ListChecks size={11} /> Features
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {tab === 'specs' && hasSpecs && (
                      <motion.div
                        key="specs"
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                        variants={staggerContainer(0.04)}
                      >
                        {product.specifications.map((spec, i) => (
                          <motion.div
                            key={i}
                            className="flex items-start gap-3 py-2.5 border-b text-xs"
                            style={{ borderColor: 'var(--border)' }}
                            variants={staggerItem}
                          >
                            <span className="w-28 shrink-0 font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{spec.label}</span>
                            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{spec.value}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                    {tab === 'features' && hasFeatures && (
                      <motion.ul
                        key="features"
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                      >
                        {product.features.map((f, i) => (
                          <motion.li
                            key={i}
                            className="flex items-start gap-2.5 text-sm"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <div className="w-4 h-4 rounded-full bg-accent-light flex items-center justify-center shrink-0 mt-0.5">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                            </div>
                            {f}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* CTA Footer */}
            <div className="p-5 sm:px-7 pb-6 space-y-2.5 border-t" style={{ borderColor: 'var(--border)' }}>
              <motion.button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="w-full btn-premium-primary justify-center ripple glow-button disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={product.inStock ? { scale: 1.02 } : {}}
                whileTap={product.inStock ? { scale: 0.97 } : {}}
              >
                <Zap size={15} fill="currentColor" />
                Buy Now via WhatsApp
              </motion.button>
              <motion.button
                onClick={handleEnquiry}
                className="w-full btn-premium-whatsapp justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle size={15} fill="currentColor" />
                Ask About This Product
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
