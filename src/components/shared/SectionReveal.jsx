import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../../utils/animations';

/**
 * SectionReveal — wraps any section content with a scroll-triggered reveal
 * @param {string} className — extra classes on the wrapper
 * @param {number} delay — animation delay (seconds)
 * @param {'up'|'left'|'right'|'scale'} direction
 */
export default function SectionReveal({ children, className = '', delay = 0, direction = 'up' }) {
  const variants = {
    up: { hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -36 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 36 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } },
  };

  const chosen = variants[direction] || variants.up;

  return (
    <motion.div
      className={className}
      variants={chosen}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
