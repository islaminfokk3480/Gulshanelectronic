import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Plus, Edit2, Trash2, Percent, Settings, LogOut, Check,
  Sparkles, Grid, Eye, EyeOff, Package, Tag, Image, Video,
  TrendingUp, Star, ShoppingBag, Clock, ChevronRight, Save,
  BarChart2, Upload, Heart, AlertCircle,
} from 'lucide-react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../../utils/whatsapp';
import { useStore } from '../../context/StoreContext';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import MediaLibrary from '../shared/MediaLibrary';
import { staggerContainer, staggerItem } from '../../utils/animations';

// ── Tab list ─────────────────────────────────────────────────────────────
const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'media', label: 'Media', icon: Image },
  { id: 'offers', label: 'Offers', icon: Percent },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const BADGE_OPTIONS = ['new', 'featured', 'popular', 'sale'];

// ── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <motion.div
      className="stat-card flex items-start gap-4"
      variants={staggerItem}
      whileHover={{ y: -2 }}
    >
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
        style={{ background: `${color}18` }}
      >
        <Icon size={20} style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-black font-display" style={{ color: 'var(--text-primary)' }}>{value}</p>
        <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: 'var(--text-muted)' }}>{label}</p>
        {sub && <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────
export function AdminDashboard({ onClose }) {
  const { logout, activeTab, setActiveTab } = useAdmin();
  const store = useStore();

  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showMediaLib, setShowMediaLib] = useState(false);
  const [mediaTarget, setMediaTarget] = useState(null); // 'images' | 'thumbnail'
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Product form state ────────────────────────────────────────────────
  const [form, setForm] = useState({
    name: '', brand: '', category: '', price: '', discountPrice: '',
    description: '', images: '', video: '', thumbnail: '', inStock: true,
    hidden: false, badges: [], features: '',
    specifications: [{ label: '', value: '' }],
  });

  // ── Offer form state ──────────────────────────────────────────────────
  const [offerForm, setOfferForm] = useState({
    title: '', subtitle: '', discount: '', category: '', bgColor: 'var(--accent)',
  });
  const [showOfferForm, setShowOfferForm] = useState(false);

  const resetProductForm = useCallback(() => {
    setForm({
      name: '', brand: store.brands[0]?.id || '', category: store.categories[0]?.id || '',
      price: '', discountPrice: '', description: '', images: '', video: '', thumbnail: '',
      inStock: true, hidden: false, badges: [], features: '',
      specifications: [{ label: '', value: '' }],
    });
    setEditingProduct(null);
  }, [store.brands, store.categories]);

  const handleEditProduct = (prod) => {
    setForm({
      name: prod.name,
      brand: prod.brand,
      category: prod.category,
      price: prod.price,
      discountPrice: prod.discountPrice || '',
      description: prod.description,
      images: prod.images?.join(', ') || '',
      video: prod.video || '',
      thumbnail: prod.thumbnail || '',
      inStock: prod.inStock,
      hidden: prod.hidden || false,
      badges: prod.badges || [],
      features: prod.features?.join('\n') || '',
      specifications: prod.specifications?.length
        ? prod.specifications
        : [{ label: '', value: '' }],
    });
    setEditingProduct(prod);
    setShowProductForm(true);
    setSidebarOpen(false);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    // Ensure brand/category are resolved to IDs. If user typed a name, try to find existing by name
    let brandVal = form.brand;
    if (!store.brands.some(b => b.id === brandVal)) {
      const existingByName = store.brands.find(b => b.name.toLowerCase() === (brandVal || '').toLowerCase());
      if (existingByName) brandVal = existingByName.id;
      else if (brandVal && brandVal.trim()) {
        const nb = store.addBrand({ name: brandVal.trim() });
        brandVal = nb.id;
      }
    }

    let categoryVal = form.category;
    if (!store.categories.some(c => c.id === categoryVal)) {
      const existingCat = store.categories.find(c => c.name.toLowerCase() === (categoryVal || '').toLowerCase());
      if (existingCat) categoryVal = existingCat.id;
      else if (categoryVal && categoryVal.trim()) {
        const nc = store.addCategory({ name: categoryVal.trim() });
        categoryVal = nc.id;
      }
    }

    const imgs = form.images.split(',').map(s => s.trim()).filter(Boolean);
    const featuresArr = form.features.split('\n').map(s => s.trim()).filter(Boolean);
    const specsClean = form.specifications.filter(s => s.label && s.value);
    const productData = {
      name: form.name,
      brand: brandVal,
      category: categoryVal,
      price: parseFloat(form.price),
      discountPrice: form.discountPrice ? parseFloat(form.discountPrice) : null,
      description: form.description,
      images: imgs.length > 0 ? imgs : ['https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=600&q=80'],
      video: form.video || null,
      thumbnail: form.thumbnail || null,
      inStock: form.inStock,
      hidden: form.hidden,
      badges: form.badges,
      features: featuresArr,
      specifications: specsClean,
      rating: editingProduct?.rating ?? 4.8,
      reviews: editingProduct?.reviews ?? 1,
    };
    if (editingProduct) {
      store.updateProduct(editingProduct.id, productData);
    } else {
      store.addProduct(productData);
    }
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      resetProductForm();
      setShowProductForm(false);
    }, 1000);
  };

  const toggleBadge = (badge) => {
    setForm(prev => ({
      ...prev,
      badges: prev.badges.includes(badge)
        ? prev.badges.filter(b => b !== badge)
        : [...prev.badges, badge],
    }));
  };

  const addSpec = () => setForm(prev => ({
    ...prev,
    specifications: [...prev.specifications, { label: '', value: '' }],
  }));

  const updateSpec = (idx, field, val) => {
    setForm(prev => {
      const specs = [...prev.specifications];
      specs[idx] = { ...specs[idx], [field]: val };
      return { ...prev, specifications: specs };
    });
  };

  const removeSpec = (idx) => setForm(prev => ({
    ...prev,
    specifications: prev.specifications.filter((_, i) => i !== idx),
  }));

  const handleSaveOffer = (e) => {
    e.preventDefault();
    store.addOffer({
      title: offerForm.title,
      subtitle: offerForm.subtitle,
      discount: offerForm.discount,
      category: offerForm.category || 'mobiles',
      bgColor: offerForm.bgColor,
      expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    });
    setOfferForm({ title: '', subtitle: '', discount: '', category: '', bgColor: 'var(--accent)' });
    setShowOfferForm(false);
  };

  const openMediaLib = (target) => {
    setMediaTarget(target);
    setShowMediaLib(true);
  };

  const handleMediaSelect = (item) => {
    if (mediaTarget === 'images') {
      setForm(prev => ({
        ...prev,
        images: prev.images ? `${prev.images}, ${item.url}` : item.url,
      }));
    } else if (mediaTarget === 'thumbnail') {
      setForm(prev => ({ ...prev, thumbnail: item.url }));
    }
  };

  // ── Dashboard stats ─────────────────────────────────────────────────────
  const stats = [
    {
      icon: Package, label: 'Total Products', color: 'var(--accent)',
      value: store.products.length,
      sub: `${store.products.filter(p => p.hidden).length} hidden`,
    },
    {
      icon: Star, label: 'Featured', color: '#8B5CF6',
      value: store.products.filter(p => p.badges?.includes('featured')).length,
      sub: 'In showcase',
    },
    {
      icon: TrendingUp, label: 'New Arrivals', color: '#3B82F6',
      value: store.products.filter(p => p.badges?.includes('new')).length,
      sub: 'With NEW badge',
    },
    {
      icon: ShoppingBag, label: 'Best Sellers', color: '#F59E0B',
      value: store.products.filter(p => p.badges?.includes('popular')).length,
      sub: 'Hot products',
    },
    {
      icon: Tag, label: 'Categories', color: '#06B6D4',
      value: store.categories.length,
    },
    {
      icon: Image, label: 'Gallery Items', color: '#EC4899',
      value: store.gallery.length,
      sub: `${store.gallery.filter(g => g.type === 'video').length} videos`,
    },
    {
      icon: Percent, label: 'Active Offers', color: '#EF4444',
      value: store.offers.length,
    },
    {
      icon: AlertCircle, label: 'Out of Stock', color: '#6B7280',
      value: store.products.filter(p => !p.inStock).length,
    },
  ];

  return (
    <>
      {/* Main Dashboard */}
      <div className="fixed inset-0 z-[200] overflow-hidden bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
        <motion.div
          className="w-full max-w-none sm:max-w-6xl rounded-none sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border h-[96vh] sm:h-auto"
          style={{
            background: 'var(--bg-primary)',
            borderColor: 'var(--border)',
            maxHeight: '95vh',
            minHeight: '70vh',
          }}
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 24 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        >
          {/* ── Sidebar ─────────────────────────────────────────────── */}
          <div
            className="hidden md:flex w-56 shrink-0 flex-col justify-between border-r p-5"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
          >
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,var(--accent-2),var(--accent))' }}>
                    <Sparkles size={13} className="text-white" />
                  </div>
                  <span className="font-display font-black text-xs uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Admin</span>
                </div>
                <p className="text-[9px] uppercase font-bold tracking-widest text-accent">Showroom Control</p>
              </div>

              <nav className="flex flex-col gap-1">
                {TABS.map(tab => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id); setShowProductForm(false); }}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all text-left"
                      style={{
                        background: isActive ? 'linear-gradient(135deg, var(--accent-2), var(--accent))' : 'transparent',
                        color: isActive ? 'white' : 'var(--text-secondary)',
                      }}
                    >
                      <Icon size={13} /> {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={() => { logout(); onClose(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut size={13} /> Logout
              </button>
            </div>
          </div>

          {/* ── Main Area ──────────────────────────────────────────── */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b shrink-0" style={{ borderColor: 'var(--border)' }}>
              {/* Mobile tab selector */}
              <div className="flex items-center gap-2 md:hidden overflow-x-auto hide-scrollbar">
                {TABS.map(t => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => { setActiveTab(t.id); setShowProductForm(false); }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider shrink-0 transition-all ${activeTab === t.id ? 'tab-active' : 'tab-inactive'}`}
                    >
                      <Icon size={11} /> {t.label}
                    </button>
                  );
                })}
              </div>

              <h1 className="hidden md:block text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                {TABS.find(t => t.id === activeTab)?.label}
              </h1>

              <div className="flex items-center gap-2 ml-auto">
                <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-colors shrink-0">
                  <X size={16} style={{ color: 'var(--text-muted)' }} />
                </button>
              </div>
            </div>
            {/* Centered Add Product button (placed under top bar) */}
            {activeTab === 'products' && !showProductForm && (
              <div className="flex justify-center mt-3 px-4">
                <motion.button
                  onClick={() => { resetProductForm(); setShowProductForm(true); }}
                  className="btn-premium-primary py-2 px-6 text-sm w-full max-w-xs sm:max-w-md flex items-center justify-center"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                >
                  <Plus size={14} />
                  <span className="ml-2">Add Product</span>
                </motion.button>
              </div>
            )}

            {/* WhatsApp quick contact */}
            <div className="absolute top-4 right-20 hidden sm:flex">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-premium-whatsapp flex items-center gap-2">
                <MessageCircle size={14} /> Chat on WhatsApp
              </a>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <AnimatePresence mode="wait">

                {/* ── DASHBOARD TAB ────────────────────────────────────── */}
                {activeTab === 'dashboard' && (
                  <motion.div key="dashboard" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                    <motion.div
                      className="grid grid-cols-2 md:grid-cols-4 gap-3"
                      variants={staggerContainer(0.06)}
                      initial="hidden"
                      animate="visible"
                    >
                      {stats.map(s => <StatCard key={s.label} {...s} />)}
                    </motion.div>

                    {/* Recent Activity */}
                    {store.activityLog.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
                          Recent Activity
                        </h3>
                        <div className="space-y-2">
                          {store.activityLog.slice(0, 8).map((log, i) => (
                            <motion.div
                              key={i}
                              className="flex items-center gap-3 p-3 rounded-xl"
                              style={{ background: 'var(--bg-secondary)' }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.04 }}
                            >
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--accent-light)' }}>
                                <Clock size={12} style={{ color: 'var(--accent)' }} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{log.action}</p>
                                <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{log.name}</p>
                              </div>
                              <p className="text-[9px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Category distribution */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Products by Category</h3>
                      <div className="space-y-2.5">
                        {store.categories.map(cat => {
                          const count = store.products.filter(p => p.category === cat.id).length;
                          const pct = store.products.length > 0 ? (count / store.products.length) * 100 : 0;
                          return (
                            <div key={cat.id} className="flex items-center gap-3">
                              <span className="text-xs w-28 shrink-0 truncate" style={{ color: 'var(--text-secondary)' }}>{cat.name}</span>
                              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-hover)' }}>
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ background: cat.color || 'var(--accent)' }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                />
                              </div>
                              <span className="text-xs font-bold w-6 text-right" style={{ color: 'var(--text-muted)' }}>{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── PRODUCTS TAB ─────────────────────────────────────── */}
                {activeTab === 'products' && !showProductForm && (
                  <motion.div key="products-list" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                    {store.products.length === 0 && (
                      <div className="text-center py-16">
                        <Package size={36} className="mx-auto mb-3 opacity-30" style={{ color: 'var(--text-muted)' }} />
                        <p className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>No products yet. Add your first product!</p>
                      </div>
                    )}
                    {store.products.map((prod, i) => (
                      <motion.div
                        key={prod.id}
                        className="flex items-center gap-3 p-3.5 rounded-2xl border transition-all hover:border-accent/30"
                        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        layout
                      >
                        <div className="relative shrink-0">
                          <img
                            src={prod.thumbnail || prod.images?.[0]}
                            alt={prod.name}
                            className="w-12 h-12 rounded-xl object-cover"
                            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=100&q=60'; }}
                          />
                          {prod.hidden && (
                            <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                              <EyeOff size={12} className="text-white" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold truncate" style={{ color: prod.hidden ? 'var(--text-muted)' : 'var(--text-primary)' }}>{prod.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] uppercase font-semibold text-accent">{prod.brand}</span>
                            {prod.badges?.slice(0, 2).map(b => (
                              <span key={b} className={`badge badge-${b === 'popular' ? 'hot' : b}`}>{b}</span>
                            ))}
                            {prod.hidden && <span className="badge" style={{ background: 'var(--border-hover)', color: 'var(--text-muted)' }}>Hidden</span>}
                          </div>
                        </div>
                        <p className="text-xs font-black shrink-0 text-gradient">
                          Rs {(prod.discountPrice || prod.price)?.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => store.toggleProductVisibility(prod.id)}
                            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            title={prod.hidden ? 'Show product' : 'Hide product'}
                          >
                            {prod.hidden
                              ? <Eye size={13} style={{ color: 'var(--accent)' }} />
                              : <EyeOff size={13} style={{ color: 'var(--text-muted)' }} />}
                          </button>
                          <button
                            onClick={() => handleEditProduct(prod)}
                            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <Edit2 size={13} style={{ color: 'var(--text-secondary)' }} />
                          </button>
                          <button
                            onClick={() => store.deleteProduct(prod.id)}
                            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 size={13} className="text-red-400" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* ── PRODUCT FORM ─────────────────────────────────────── */}
                {activeTab === 'products' && showProductForm && (
                  <motion.div key="product-form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <div className="flex items-center gap-3 mb-6">
                      <button
                        onClick={() => { setShowProductForm(false); resetProductForm(); }}
                        className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      >
                        <X size={16} style={{ color: 'var(--text-muted)' }} />
                      </button>
                      <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {editingProduct ? `Editing: ${editingProduct.name}` : 'Add New Product'}
                      </h2>
                    </div>

                    <form onSubmit={handleSaveProduct} className="space-y-5">
                      {/* Basic info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="label-field">Product Name *</label>
                          <input required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="iPhone 15 Pro Max" className="input-field" />
                        </div>
                        <div>
                          <label className="label-field">Brand</label>
                          <input list="brands-list" value={form.brand} onChange={e => setForm(p => ({ ...p, brand: e.target.value }))} placeholder="Type brand id or name (e.g. Apple)" className="input-field" />
                          <datalist id="brands-list">
                            {store.brands.map(b => <option key={b.id} value={b.name} />)}
                          </datalist>
                          <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>Type to search or add a new brand (will be created automatically)</p>
                        </div>
                        <div>
                          <label className="label-field">Category</label>
                          <input list="categories-list" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} placeholder="Type category id or name (e.g. mobiles)" className="input-field" />
                          <datalist id="categories-list">
                            {store.categories.map(c => <option key={c.id} value={c.name} />)}
                          </datalist>
                          <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>Type to search or add a new category (will be created automatically)</p>
                        </div>
                        <div>
                          <label className="label-field">Price (Rs) *</label>
                          <input required type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} placeholder="99999" className="input-field" />
                        </div>
                        <div>
                          <label className="label-field">Sale Price (Rs)</label>
                          <input type="number" value={form.discountPrice} onChange={e => setForm(p => ({ ...p, discountPrice: e.target.value }))} placeholder="Optional" className="input-field" />
                        </div>
                        <div>
                          <label className="label-field">Stock Status</label>
                          <label className="flex items-center gap-2">
                            <input type="checkbox" checked={form.inStock} onChange={e => setForm(p => ({ ...p, inStock: e.target.checked }))} className="input-checkbox" />
                            <span className="text-xs">{form.inStock ? 'In Stock' : 'Out of Stock'}</span>
                          </label>
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="label-field">Description</label>
                        <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Describe the product..." rows={3} className="input-field resize-none" />
                      </div>

                      {/* Features */}
                      <div>
                        <label className="label-field">Key Features (one per line)</label>
                        <textarea value={form.features} onChange={e => setForm(p => ({ ...p, features: e.target.value }))} placeholder="5G connectivity&#10;48MP camera&#10;5000mAh battery" rows={3} className="input-field resize-none" />
                      </div>

                      {/* Specifications */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="label-field mb-0">Specifications</label>
                          <button type="button" onClick={addSpec} className="text-[10px] font-bold text-accent hover:text-accent/80 flex items-center gap-1">
                            <Plus size={10} /> Add Row
                          </button>
                        </div>
                        <div className="space-y-2">
                          {form.specifications.map((spec, idx) => (
                            <div key={idx} className="flex gap-2">
                              <input
                                value={spec.label}
                                onChange={e => updateSpec(idx, 'label', e.target.value)}
                                placeholder="Label (e.g. RAM)"
                                className="input-field flex-1"
                              />
                              <input
                                value={spec.value}
                                onChange={e => updateSpec(idx, 'value', e.target.value)}
                                placeholder="Value (e.g. 8 GB)"
                                className="input-field flex-1"
                              />
                              <button type="button" onClick={() => removeSpec(idx)} className="w-9 h-11 flex items-center justify-center hover:text-red-400 transition-colors shrink-0">
                                <X size={13} style={{ color: 'var(--text-muted)' }} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Media */}
                      <div className="space-y-3">
                        <div>
                          <label className="label-field">Product Images (comma-separated URLs)</label>
                          <div className="flex gap-2">
                            <input value={form.images} onChange={e => setForm(p => ({ ...p, images: e.target.value }))} placeholder="https://..." className="input-field flex-1" />
                            <button type="button" onClick={() => openMediaLib('images')} className="btn-premium-secondary py-2 px-3 text-xs shrink-0">
                              <Upload size={12} /> Library
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="label-field">Thumbnail Image URL</label>
                          <div className="flex gap-2">
                            <input value={form.thumbnail} onChange={e => setForm(p => ({ ...p, thumbnail: e.target.value }))} placeholder="Optional thumbnail..." className="input-field flex-1" />
                            <button type="button" onClick={() => openMediaLib('thumbnail')} className="btn-premium-secondary py-2 px-3 text-xs shrink-0">
                              <Upload size={12} /> Library
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="label-field">Product Video URL (YouTube embed or MP4)</label>
                          <input value={form.video} onChange={e => setForm(p => ({ ...p, video: e.target.value }))} placeholder="https://www.youtube.com/embed/..." className="input-field" />
                        </div>
                      </div>

                      {/* Badges */}
                      <div>
                        <label className="label-field">Product Badges</label>
                        <div className="flex flex-wrap gap-2">
                          {BADGE_OPTIONS.map(badge => (
                            <button
                              key={badge}
                              type="button"
                              onClick={() => toggleBadge(badge)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                                form.badges.includes(badge)
                                  ? 'border-accent bg-accent-light text-accent'
                                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-hover)]'
                              }`}
                            >
                              {form.badges.includes(badge) && <Check size={10} />}
                              {badge}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Visibility */}
                      <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                        <label className="flex items-center gap-3 cursor-pointer flex-1">
                          <div
                            onClick={() => setForm(p => ({ ...p, hidden: !p.hidden }))}
                            className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer ${form.hidden ? 'bg-gray-400' : 'bg-accent'}`}
                          >
                            <motion.div
                              className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                              animate={{ left: form.hidden ? '4px' : '20px' }}
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                              {form.hidden ? 'Hidden from customers' : 'Visible to customers'}
                            </p>
                            <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Toggle to show/hide this product on the storefront</p>
                          </div>
                        </label>
                      </div>

                      {/* Submit */}
                      <div className="flex gap-3 pt-2">
                        <motion.button
                          type="submit"
                          className="btn-premium-primary flex-1 justify-center ripple"
                          whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                        >
                          {saveSuccess ? <><Check size={14} /> Saved!</> : <><Save size={14} /> {editingProduct ? 'Update Product' : 'Add Product'}</>}
                        </motion.button>
                        <button
                          type="button"
                          onClick={() => { setShowProductForm(false); resetProductForm(); }}
                          className="btn-premium-secondary px-4"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {/* ── MEDIA TAB ────────────────────────────────────────── */}
                {activeTab === 'media' && (
                  <motion.div key="media" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <MediaLibrary onClose={() => setActiveTab('dashboard')} onSelect={() => {}} multiSelect />
                  </motion.div>
                )}

                {/* ── OFFERS TAB ───────────────────────────────────────── */}
                {activeTab === 'offers' && (
                  <motion.div key="offers" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                    <button
                      onClick={() => setShowOfferForm(!showOfferForm)}
                      className="btn-premium-primary text-xs py-2 px-4"
                    >
                      <Plus size={13} /> New Offer
                    </button>

                    <AnimatePresence>
                      {showOfferForm && (
                        <motion.form
                          onSubmit={handleSaveOffer}
                          className="p-5 rounded-2xl space-y-4 border"
                          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="label-field">Title *</label>
                              <input required value={offerForm.title} onChange={e => setOfferForm(p => ({ ...p, title: e.target.value }))} placeholder="Eid Special Sale" className="input-field" />
                            </div>
                            <div>
                              <label className="label-field">Discount Text *</label>
                              <input required value={offerForm.discount} onChange={e => setOfferForm(p => ({ ...p, discount: e.target.value }))} placeholder="30% OFF" className="input-field" />
                            </div>
                            <div>
                              <label className="label-field">Subtitle</label>
                              <input value={offerForm.subtitle} onChange={e => setOfferForm(p => ({ ...p, subtitle: e.target.value }))} placeholder="Up to 30% off on all..." className="input-field" />
                            </div>
                            <div>
                              <label className="label-field">Category</label>
                              <input value={offerForm.category} onChange={e => setOfferForm(p => ({ ...p, category: e.target.value }))} placeholder="All or type category id/name" className="input-field" />
                            </div>
                          </div>
                          <button type="submit" className="btn-premium-primary text-xs py-2 px-5">
                            <Check size={13} /> Add Offer
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>

                    <div className="space-y-3">
                      {store.offers.map((offer, i) => (
                        <motion.div
                          key={offer.id}
                          className="flex items-center gap-4 p-4 rounded-2xl border"
                          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                        >
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-black" style={{ background: offer.bgColor || 'var(--accent)' }}>
                            {offer.discount}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>{offer.title}</p>
                            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{offer.subtitle}</p>
                          </div>
                          <button onClick={() => store.deleteOffer(offer.id)} className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-colors shrink-0">
                            <Trash2 size={13} className="text-red-400" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ── SETTINGS TAB ─────────────────────────────────────── */}
                {activeTab === 'settings' && (
                  <motion.div key="settings" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <SettingsPanel store={store} />
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Media Library Portal */}
      <AnimatePresence>
        {showMediaLib && (
          <div style={{ zIndex: 300, position: 'fixed', inset: 0 }}>
            <MediaLibrary
              onClose={() => setShowMediaLib(false)}
              onSelect={handleMediaSelect}
              multiSelect={mediaTarget === 'images'}
            />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Settings Panel ────────────────────────────────────────────────────────
function SettingsPanel({ store }) {
  const [info, setInfo] = useState({ ...store.storeInfo });
  const [saved, setSaved] = useState(false);
  const { theme, setTheme, AVAILABLE } = useTheme();
  const [themeSel, setThemeSel] = useState(theme);

  const handleSave = (e) => {
    e.preventDefault();
    store.setStoreInfo(info);
    // persist admin-selected theme
    if (themeSel && AVAILABLE.includes(themeSel)) setTheme(themeSel);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label-field">Store Name</label>
          <input value={info.name} onChange={e => setInfo(p => ({ ...p, name: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Tagline</label>
          <input value={info.tagline} onChange={e => setInfo(p => ({ ...p, tagline: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Phone</label>
          <input value={info.phone} onChange={e => setInfo(p => ({ ...p, phone: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">WhatsApp Number</label>
          <input value={info.whatsapp} onChange={e => setInfo(p => ({ ...p, whatsapp: e.target.value }))} className="input-field" />
        </div>
        <div className="sm:col-span-2">
          <label className="label-field">Address</label>
          <input value={info.address} onChange={e => setInfo(p => ({ ...p, address: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Weekday Hours</label>
          <input value={info.hours?.weekdays} onChange={e => setInfo(p => ({ ...p, hours: { ...p.hours, weekdays: e.target.value } }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Friday Hours</label>
          <input value={info.hours?.friday} onChange={e => setInfo(p => ({ ...p, hours: { ...p.hours, friday: e.target.value } }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Saturday Hours</label>
          <input value={info.hours?.saturday || ''} onChange={e => setInfo(p => ({ ...p, hours: { ...p.hours, saturday: e.target.value } }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Sunday Hours</label>
          <input value={info.hours?.sunday || ''} onChange={e => setInfo(p => ({ ...p, hours: { ...p.hours, sunday: e.target.value } }))} className="input-field" />
        </div>
        <div>
          <label className="label-field">Facebook URL</label>
          <input value={info.social?.facebook || ''} onChange={e => setInfo(p => ({ ...p, social: { ...p.social, facebook: e.target.value } }))} className="input-field" placeholder="https://facebook.com/..." />
        </div>
        <div>
          <label className="label-field">Instagram URL</label>
          <input value={info.social?.instagram || ''} onChange={e => setInfo(p => ({ ...p, social: { ...p.social, instagram: e.target.value } }))} className="input-field" placeholder="https://instagram.com/..." />
        </div>
      </div>
      <div>
        <label className="label-field">Admin Theme</label>
        <select value={themeSel} onChange={e => setThemeSel(e.target.value)} className="input-field">
          {AVAILABLE.map(t => (
            <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
        <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>Select a theme for the admin UI (persists)</p>
      </div>
      <motion.button
        type="submit"
        className="btn-premium-primary text-xs py-2.5 px-6"
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      >
        {saved ? <><Check size={13} /> Saved!</> : <><Save size={13} /> Save Settings</>}
      </motion.button>
    </form>
  );
}
