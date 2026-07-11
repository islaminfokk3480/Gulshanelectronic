import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ShieldAlert, ShieldCheck, Eye, EyeOff, Zap } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { accessDeniedShake } from '../../utils/animations';

export default function AdminLoginModal() {
  const { showAdminModal, closeAdminModal, login, authError, accessDenied } = useAdmin();
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(password);
    if (ok) {
      setSuccess(true);
      setTimeout(() => { setPassword(''); setSuccess(false); }, 800);
    }
  };

  return (
    <AnimatePresence>
      {showAdminModal && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeAdminModal}
        >
          <motion.div
            animate={accessDenied ? accessDeniedShake : {}}
            style={{ width: '100%', maxWidth: '400px' }}
          >
            <motion.div
              className="w-full rounded-3xl overflow-hidden premium-glass-strong relative"
              style={{ background: 'var(--bg-card)' }}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Gradient top accent */}
              <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }} />

              {/* Glowing orb background */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background: success ? 'rgba(var(--accent-rgb),0.2)' : accessDenied ? 'rgba(239,68,68,0.15)' : 'rgba(var(--accent-rgb),0.08)',
                  filter: 'blur(60px)',
                  transition: 'background 0.4s ease',
                }}
              />

              <div className="relative p-8 space-y-6">
                {/* Icon + Title */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{
                        background: success
                          ? 'linear-gradient(135deg, var(--accent-2), var(--accent))'
                          : accessDenied
                          ? 'linear-gradient(135deg, #EF4444, #DC2626)'
                          : 'var(--bg-secondary)',
                        border: '1px solid var(--border)',
                      }}
                      animate={success ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.4 }}
                    >
                      <AnimatePresence mode="wait">
                        {success ? (
                          <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <ShieldCheck size={20} className="text-white" />
                          </motion.div>
                        ) : accessDenied ? (
                          <motion.div key="denied" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <ShieldAlert size={20} className="text-white" />
                          </motion.div>
                        ) : (
                          <motion.div key="lock" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <Lock size={18} style={{ color: 'var(--accent)' }} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                    <div>
                      <h3 className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                        Admin Verification
                      </h3>
                      <p className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: 'var(--text-muted)' }}>
                        Gulshan Electronics Portal
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={closeAdminModal}
                    className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-colors"
                  >
                    <X size={16} style={{ color: 'var(--text-muted)' }} />
                  </button>
                </div>

                {/* Error Message */}
                <AnimatePresence>
                  {authError && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginBottom: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="flex items-center gap-2.5 p-3.5 rounded-xl text-xs font-semibold text-red-400"
                        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                      >
                        <ShieldAlert size={14} className="shrink-0" />
                        <span>{authError}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Success Message */}
                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-2.5 p-3.5 rounded-xl text-xs font-semibold text-accent"
                          style={{ background: 'rgba(var(--accent-rgb),0.08)', border: '1px solid rgba(var(--accent-rgb),0.2)' }}
                    >
                      <ShieldCheck size={14} className="shrink-0" />
                      <span>Access granted! Opening dashboard...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="label-field">Enter Admin Password</label>
                    <div className="relative">
                      <input
                        type={showPw ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="input-field pr-11"
                        autoFocus
                        disabled={success}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw(!showPw)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {showPw
                          ? <EyeOff size={14} style={{ color: 'var(--text-muted)' }} />
                          : <Eye size={14} style={{ color: 'var(--text-muted)' }} />
                        }
                      </button>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    className="btn-primary ripple glow-button"
                    disabled={success}
                    whileHover={!success ? { scale: 1.02 } : {}}
                    whileTap={!success ? { scale: 0.98 } : {}}
                    style={{ opacity: success ? 0.6 : 1 }}
                  >
                    <Zap size={14} fill="currentColor" />
                    {success ? 'Unlocking Dashboard...' : 'Unlock Dashboard'}
                  </motion.button>
                </form>

                <p className="text-center text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  Authorized personnel only • Gulshan Electronics
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
