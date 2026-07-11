import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Trash2, Check, Image, Video, Plus, Eye } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { scaleIn } from '../../utils/animations';

/**
 * MediaLibrary — Admin media management modal
 * Supports: image/video upload (base64 or URL), preview, delete, multi-select
 */
export default function MediaLibrary({ onClose, onSelect, multiSelect = false }) {
  const { gallery, addGalleryItem, deleteGalleryItem } = useStore();
  const [selected, setSelected] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [urlType, setUrlType] = useState('image');
  const [previewItem, setPreviewItem] = useState(null);
  const [tab, setTab] = useState('library'); // 'library' | 'upload'
  const fileRef = useRef(null);

  const compressImage = useCallback((file) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new window.Image();
      img.onload = () => {
        const maxW = 1200;
        const ratio = Math.min(maxW / img.width, 1);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.src = URL.createObjectURL(file);
    });
  }, []);

  const handleFiles = useCallback(async (files) => {
    setUploading(true);
    for (const file of Array.from(files)) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');
      if (!isImage && !isVideo) continue;

      if (isImage) {
        const dataUrl = await compressImage(file);
        addGalleryItem({ url: dataUrl, alt: file.name.replace(/\.[^.]+$/, ''), type: 'image' });
      } else {
        const dataUrl = await new Promise(res => {
          const reader = new FileReader();
          reader.onload = e => res(e.target.result);
          reader.readAsDataURL(file);
        });
        addGalleryItem({ url: dataUrl, alt: file.name.replace(/\.[^.]+$/, ''), type: 'video' });
      }
    }
    setUploading(false);
    setTab('library');
  }, [addGalleryItem, compressImage]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleUrlAdd = () => {
    if (!urlInput.trim()) return;
    addGalleryItem({ url: urlInput.trim(), alt: 'Uploaded media', type: urlType });
    setUrlInput('');
    setTab('library');
  };

  const toggleSelect = (item) => {
    if (multiSelect) {
      setSelected(prev =>
        prev.find(s => s.id === item.id)
          ? prev.filter(s => s.id !== item.id)
          : [...prev, item]
      );
    } else {
      setSelected([item]);
    }
  };

  const handleConfirm = () => {
    if (selected.length === 0) return;
    onSelect?.(multiSelect ? selected : selected[0]);
    onClose?.();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="w-full max-w-4xl rounded-3xl overflow-hidden flex flex-col premium-glass-strong"
        style={{ maxHeight: '88vh', background: 'var(--bg-card)' }}
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div>
            <h2 className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>Media Library</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{gallery.length} files • Drag & drop or paste URL</p>
          </div>
          <div className="flex items-center gap-2">
            {selected.length > 0 && (
              <motion.button
                onClick={handleConfirm}
                className="btn-premium-primary py-2 px-4 text-xs"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              >
                <Check size={13} />
                Use Selected ({selected.length})
              </motion.button>
            )}
            <button onClick={onClose} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-colors">
              <X size={18} style={{ color: 'var(--text-muted)' }} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4">
          {[
            { id: 'library', label: 'Library', icon: Image },
            { id: 'upload', label: 'Upload', icon: Upload },
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${tab === t.id ? 'tab-active' : 'tab-inactive'}`}
              >
                <Icon size={13} /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {tab === 'library' ? (
              <motion.div
                key="library"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {gallery.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
                      <Image size={28} style={{ color: 'var(--text-muted)' }} />
                    </div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>No media yet. Upload some files!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {gallery.map((item) => {
                      const isSelected = selected.find(s => s.id === item.id);
                      return (
                        <motion.div
                          key={item.id}
                          className={`media-thumb group ${isSelected ? 'selected' : ''}`}
                          style={{ aspectRatio: 'auto' }}
                          onClick={() => toggleSelect(item)}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25 }}
                        >
                          {item.type === 'video' ? (
                            <div className="w-full h-36 bg-black flex items-center justify-center">
                              <Video size={24} className="text-white opacity-60" />
                              <p className="absolute bottom-1 left-1 right-1 text-[9px] text-white/70 truncate text-center">{item.alt}</p>
                            </div>
                          ) : (
                            <div className="w-full h-36 flex items-center justify-center bg-[var(--bg-secondary)]">
                              <img src={item.url} alt={item.alt} className="max-h-full max-w-full object-contain" loading="lazy" />
                            </div>
                          )}

                          {/* Selection check */}
                          {isSelected && (
                            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'var(--accent-light)' }}>
                              <div className="w-7 h-7 rounded-full" style={{ background: 'var(--accent)' , display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Check size={13} className="text-white" />
                              </div>
                            </div>
                          )}

                          {/* Hover actions */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                            <button
                              onClick={e => { e.stopPropagation(); setPreviewItem(item); }}
                              className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition-colors"
                            >
                              <Eye size={13} className="text-white" />
                            </button>
                            <button
                              onClick={e => { e.stopPropagation(); deleteGalleryItem(item.id); }}
                              className="w-8 h-8 rounded-lg bg-red-500/80 backdrop-blur flex items-center justify-center hover:bg-red-500 transition-colors"
                            >
                              <Trash2 size={13} className="text-white" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Drag & Drop Zone */}
                <div
                  className={`media-drop-zone p-10 text-center flex flex-col items-center gap-4 ${dragOver ? 'drag-over' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileRef.current?.click()}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'var(--accent-light)' }}>
                    {uploading ? (
                      <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload size={24} style={{ color: 'var(--accent)' }} />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {uploading ? 'Processing...' : 'Drop images or videos here'}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      Supports JPG, PNG, WebP, MP4 • Auto-compressed to WebP
                    </p>
                  </div>
                  {!uploading && (
                    <button className="btn-premium-primary py-2 px-5 text-xs">
                      <Plus size={13} /> Browse Files
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    onChange={e => handleFiles(e.target.files)}
                  />
                </div>

                {/* URL Input */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Or add by URL</p>
                  <div className="flex gap-2">
                    <select
                      value={urlType}
                      onChange={e => setUrlType(e.target.value)}
                      className="input-field w-28 shrink-0"
                    >
                      <option value="image">Image</option>
                      <option value="video">Video</option>
                    </select>
                    <input
                      type="url"
                      value={urlInput}
                      onChange={e => setUrlInput(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="input-field flex-1"
                      onKeyDown={e => e.key === 'Enter' && handleUrlAdd()}
                    />
                    <button onClick={handleUrlAdd} className="btn-premium-primary py-2 px-4 text-xs shrink-0">
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Lightbox Preview */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-3xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setPreviewItem(null)}
                className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black transition-colors"
              >
                <X size={16} />
              </button>
              {previewItem.type === 'video' ? (
                <video src={previewItem.url} controls autoPlay className="w-full rounded-2xl" />
              ) : (
                <img src={previewItem.url} alt={previewItem.alt} className="w-full rounded-2xl max-h-[80vh] object-contain" />
              )}
              <p className="text-center text-white/70 text-xs mt-3">{previewItem.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
