import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle, Plus, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../../utils/whatsapp';
import { useAdmin } from '../../context/AdminContext';
import { AdminDashboard } from '../admin/AdminDashboard';

// ── WhatsApp Float ─────────────────────────────────────────────────────────
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <MessageCircle size={26} className="text-white relative z-10" fill="currentColor" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ── Back to Top ────────────────────────────────────────────────────────────
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          whileHover={{ scale: 1.1, borderColor: 'var(--accent)' }}
          whileTap={{ scale: 0.93 }}
          aria-label="Back to top"
          style={{ color: 'var(--text-primary)' }}
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── Admin FAB (+ button) ───────────────────────────────────────────────────
export function AdminFAB() {
  const { isAuthenticated, openAdminModal } = useAdmin();
  const [showPanel, setShowPanel] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (isAuthenticated) {
      setShowPanel(true);
    } else {
      openAdminModal();
    }
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.button
            onClick={handleClick}
            className={`admin-fab ${isAuthenticated ? 'authenticated' : ''}`}
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            aria-label={isAuthenticated ? 'Open Admin Dashboard' : 'Admin Login'}
            title={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
          >
            <AnimatePresence mode="wait">
              {isAuthenticated ? (
                <motion.div
                  key="shield"
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 90, scale: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ShieldCheck size={20} className="text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="plus"
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 90, scale: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Plus size={22} className="text-white" strokeWidth={2.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Admin Dashboard Modal */}
      <AnimatePresence>
        {showPanel && isAuthenticated && (
          <AdminDashboard onClose={() => setShowPanel(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
