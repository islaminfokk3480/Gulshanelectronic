import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, Star, Zap, Video } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { generateBuyNowMessage } from '../../utils/whatsapp';

export default function ProductCard({ product, onQuickView, index = 0 }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const cardRef = useRef(null);
  const wishlisted = isWishlisted(product.id);
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : null;

  // Magnetic hover effect
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    card.style.transform = `perspective(800px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)';
    }
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    window.open(generateBuyNowMessage(product), '_blank');
  };

  return (
    <motion.div
      ref={cardRef}
      className="premium-card group select-none relative cursor-pointer"
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.2s ease' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      onClick={() => onQuickView?.(product)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Frame */}
      <div className="relative overflow-hidden" style={{ height: '220px', background: 'var(--bg-secondary)' }}>
        {/* Skeleton while loading */}
        {!imgLoaded && <div className="absolute inset-0 skeleton-box" />}

        <img
          src={product.thumbnail || product.images?.[imgIdx]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=600&q=80'; setImgLoaded(true); }}
          style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.4s ease' }}
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Video indicator */}
        {product.video && (
          <div className="absolute top-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center bg-black/60 backdrop-blur">
            <Video size={12} className="text-white" />
          </div>
        )}

        {/* (Badges removed for cleaner UI) */}

        {/* Wishlist & Quick View (slide in on hover) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-3 group-hover:translate-x-0">
          {!product.video && (
            <motion.button
              onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
              className="w-9 h-9 rounded-xl flex items-center justify-center border backdrop-blur-md shadow-sm transition-all"
              style={{
                background: wishlisted ? 'rgba(239, 68, 68, 0.95)' : 'rgba(255, 255, 255, 0.15)',
                borderColor: wishlisted ? '#EF4444' : 'rgba(255,255,255,0.2)',
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart size={14} className={wishlisted ? 'text-white fill-white' : 'text-white'} />
            </motion.button>
          )}
          <motion.button
            onClick={e => { e.stopPropagation(); onQuickView?.(product); }}
            className="w-9 h-9 rounded-xl flex items-center justify-center border backdrop-blur-md shadow-sm"
            style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.2)' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Eye size={14} className="text-white" />
          </motion.button>
        </div>

        {/* Image dot indicators */}
        {product.images?.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={e => { e.stopPropagation(); setImgIdx(i); }}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{ background: i === imgIdx ? 'var(--accent)' : 'rgba(255,255,255,0.5)', transform: i === imgIdx ? 'scale(1.4)' : 'scale(1)' }}
              />
            ))}
          </div>
        )}

        {/* Out of Stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm flex items-center justify-center z-10">
            <span className="text-white font-black text-xs uppercase tracking-widest bg-red-500/80 px-4 py-2 rounded-xl">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent">{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            <span className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>{product.rating}</span>
            <span className="text-[9px]" style={{ color: 'var(--text-muted)' }}>({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-bold text-sm leading-snug line-clamp-2" style={{ color: 'var(--text-primary)', minHeight: '2.5rem' }}>
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="font-black text-base" style={{ color: 'var(--text-primary)' }}>
            Rs {(product.discountPrice || product.price)?.toLocaleString()}
          </span>
          {product.discountPrice && (
            <>
              <span className="text-xs line-through" style={{ color: 'var(--text-muted)' }}>
                Rs {product.price?.toLocaleString()}
              </span>
              {discount && (
                <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>(-{discount}%)</span>
              )}
            </>
          )}
        </div>

        <div className="flex gap-2 pt-0.5">
          <motion.button
            onClick={handleBuyNow}
            disabled={!product.inStock}
            className="flex-1 btn-premium-primary text-xs uppercase tracking-wider justify-center py-2.5 rounded-xl ripple disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={product.inStock ? { scale: 1.02 } : {}}
            whileTap={product.inStock ? { scale: 0.97 } : {}}
          >
            <Zap size={12} fill="currentColor" /> Buy Now
          </motion.button>
          <motion.button
            onClick={e => { e.stopPropagation(); onQuickView?.(product); }}
            className="btn-premium-secondary py-2.5 px-3 rounded-xl"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Eye size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
