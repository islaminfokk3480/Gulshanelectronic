import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PRODUCTS as INITIAL_PRODUCTS,
  CATEGORIES as INITIAL_CATEGORIES,
  BRANDS as INITIAL_BRANDS,
  OFFERS as INITIAL_OFFERS,
  GALLERY_IMAGES as INITIAL_GALLERY,
  STORE_INFO as INITIAL_STORE,
} from '../data/initialData';

const StoreContext = createContext();

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => loadFromStorage('ge-products', INITIAL_PRODUCTS));
  const [categories, setCategories] = useState(() => loadFromStorage('ge-categories', INITIAL_CATEGORIES));
  const [brands, setBrands] = useState(() => loadFromStorage('ge-brands', INITIAL_BRANDS));
  const [offers, setOffers] = useState(() => loadFromStorage('ge-offers', INITIAL_OFFERS));
  const [gallery, setGallery] = useState(() => loadFromStorage('ge-gallery', INITIAL_GALLERY));
  const [storeInfo, setStoreInfo] = useState(() => loadFromStorage('ge-storeinfo', INITIAL_STORE));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('ge-wishlist', []));
  const [activityLog, setActivityLog] = useState(() => loadFromStorage('ge-activity', []));

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('ge-products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('ge-categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('ge-brands', JSON.stringify(brands)); }, [brands]);
  useEffect(() => { localStorage.setItem('ge-offers', JSON.stringify(offers)); }, [offers]);
  useEffect(() => { localStorage.setItem('ge-gallery', JSON.stringify(gallery)); }, [gallery]);
  useEffect(() => { localStorage.setItem('ge-storeinfo', JSON.stringify(storeInfo)); }, [storeInfo]);
  useEffect(() => { localStorage.setItem('ge-wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('ge-activity', JSON.stringify(activityLog)); }, [activityLog]);

  // Activity log helper
  const logActivity = useCallback((action, name) => {
    const entry = { action, name, timestamp: Date.now() };
    setActivityLog(prev => [entry, ...prev].slice(0, 20));
  }, []);

  // ─── Product CRUD ───────────────────────────────────
  const addProduct = useCallback((product) => {
    const newProduct = {
      ...product,
      id: `p${Date.now()}`,
      hidden: product.hidden ?? false,
      video: product.video ?? null,
      thumbnail: product.thumbnail ?? null,
      features: product.features ?? [],
      specifications: product.specifications ?? [],
      rating: product.rating ?? 4.8,
      reviews: product.reviews ?? 1,
    };
    setProducts(prev => [newProduct, ...prev]);
    logActivity('Added product', newProduct.name);
    return newProduct;
  }, [logActivity]);

  const updateProduct = useCallback((id, updates) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    logActivity('Updated product', updates.name || id);
  }, [logActivity]);

  const deleteProduct = useCallback((id) => {
    const p = products.find(x => x.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    logActivity('Deleted product', p?.name || id);
  }, [products, logActivity]);

  const toggleProductVisibility = useCallback((id) => {
    setProducts(prev => prev.map(p =>
      p.id === id ? { ...p, hidden: !p.hidden } : p
    ));
  }, []);

  // ─── Category CRUD ──────────────────────────────────
  const addCategory = useCallback((cat) => {
    const newCat = { ...cat, id: `cat${Date.now()}` };
    setCategories(prev => [...prev, newCat]);
    logActivity('Added category', newCat.name);
    return newCat;
  }, [logActivity]);
  const updateCategory = useCallback((id, updates) => setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c)), []);
  const deleteCategory = useCallback((id) => setCategories(prev => prev.filter(c => c.id !== id)), []);

  // ─── Brand CRUD ─────────────────────────────────────
  const addBrand = useCallback((brand) => {
    const newBrand = { ...brand, id: `b${Date.now()}` };
    setBrands(prev => [...prev, newBrand]);
    logActivity('Added brand', newBrand.name);
    return newBrand;
  }, [logActivity]);
  const updateBrand = useCallback((id, updates) => setBrands(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b)), []);
  const deleteBrand = useCallback((id) => setBrands(prev => prev.filter(b => b.id !== id)), []);

  // ─── Offer CRUD ─────────────────────────────────────
  const addOffer = useCallback((offer) => {
    const newOffer = { ...offer, id: `o${Date.now()}` };
    setOffers(prev => [...prev, newOffer]);
    logActivity('Added offer', newOffer.title);
  }, [logActivity]);
  const updateOffer = useCallback((id, updates) => setOffers(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o)), []);
  const deleteOffer = useCallback((id) => setOffers(prev => prev.filter(o => o.id !== id)), []);

  // ─── Gallery ────────────────────────────────────────
  const addGalleryItem = useCallback((item) => {
    setGallery(prev => [{ ...item, id: `g${Date.now()}` }, ...prev]);
    logActivity('Added media', item.alt || 'Item');
  }, [logActivity]);
  const deleteGalleryItem = useCallback((id) => setGallery(prev => prev.filter(g => g.id !== id)), []);

  // ─── Wishlist ───────────────────────────────────────
  const toggleWishlist = useCallback((productId) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  }, []);
  const isWishlisted = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  // ─── Derived / Computed ─────────────────────────────
  // Public products exclude hidden
  const visibleProducts = products.filter(p => !p.hidden);
  const featuredProducts = visibleProducts.filter(p => p.badges?.includes('featured'));
  const newArrivals = visibleProducts.filter(p => p.badges?.includes('new')).slice(0, 6);
  const bestSellers = visibleProducts.filter(p => p.badges?.includes('popular')).slice(0, 6);

  return (
    <StoreContext.Provider value={{
      // State
      products, categories, brands, offers, gallery, storeInfo, wishlist, activityLog,
      // Derived
      visibleProducts, featuredProducts, newArrivals, bestSellers,
      // Product CRUD
      addProduct, updateProduct, deleteProduct, toggleProductVisibility,
      // Category CRUD
      addCategory, updateCategory, deleteCategory,
      // Brand CRUD
      addBrand, updateBrand, deleteBrand,
      // Offer CRUD
      addOffer, updateOffer, deleteOffer,
      // Gallery
      addGalleryItem, deleteGalleryItem,
      // Store info
      setStoreInfo,
      // Wishlist
      toggleWishlist, isWishlisted,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
