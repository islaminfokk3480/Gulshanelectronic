import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, Grid, List } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/products/ProductCard';
import ProductModal from '../components/products/ProductModal';
import { useSearchParams } from 'react-router-dom';

export default function Products() {
  const { visibleProducts, categories, brands, wishlist } = useStore();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState([0, 700000]);
  const [availability, setAvailability] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [showWishlistOnly, setShowWishlistOnly] = useState(searchParams.get('wishlist') === 'true');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const id = searchParams.get('id');
    if (id) {
      const p = visibleProducts.find(p => p.id === id);
      if (p) setSelectedProduct(p);
    }
    const wl = searchParams.get('wishlist');
    if (wl) setShowWishlistOnly(wl === 'true');
  }, [searchParams, visibleProducts]);

  const filtered = visibleProducts
    .filter(p => {
      if (showWishlistOnly && !wishlist.includes(p.id)) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !p.brand.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !p.category.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedBrand && p.brand !== selectedBrand) return false;
      const price = p.discountPrice || p.price;
      if (price < priceRange[0] || price > priceRange[1]) return false;
      if (availability === 'instock' && !p.inStock) return false;
      if (availability === 'outofstock' && p.inStock) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return (a.discountPrice || a.price) - (b.discountPrice || b.price);
      if (sortBy === 'price-desc') return (b.discountPrice || b.price) - (a.discountPrice || a.price);
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return b.reviews - a.reviews;
      return 0;
    });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 700000]);
    setAvailability('all');
    setSortBy('newest');
    setShowWishlistOnly(false);
  };

  const activeFiltersCount = [
    selectedCategory, selectedBrand,
    availability !== 'all' ? 'av' : '',
    sortBy !== 'newest' ? 'sort' : '',
  ].filter(Boolean).length;

  return (
    <main className="pt-24 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Header Banner */}
      <div className="px-6 py-14 border-b" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto space-y-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent-light px-3 py-1 rounded-md border border-accent">Showroom Index</span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span style={{ color: 'var(--text-primary)' }}>Browse </span>
              <span className="text-gradient font-black">Catalog</span>
            </h1>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Showing {filtered.length} of {visibleProducts.length} catalog items
            </p>
          </motion.div>

          {/* Search, filters, grid view trigger */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products by brand, category, name..."
                className="input-premium pl-11"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-full">
                  <X size={12} style={{ color: 'var(--text-muted)' }} />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input-premium w-auto text-xs uppercase font-bold tracking-wider"
              style={{ minWidth: '170px' }}
            >
              <option value="newest">Latest Items</option>
              <option value="popular">Popularity</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-premium-secondary justify-center py-2.5 px-4 text-xs uppercase tracking-wider font-semibold border"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <SlidersHorizontal size={14} /> Filters
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </motion.button>

            <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
              {[['grid', Grid], ['list', List]].map(([mode, Icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className="px-4 py-2 transition-colors duration-200"
                  style={{
                    background: viewMode === mode ? 'linear-gradient(135deg, var(--accent-2), var(--accent))' : 'var(--bg-card)',
                    color: viewMode === mode ? 'white' : 'var(--text-muted)',
                  }}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                className="w-full md:w-64 shrink-0 space-y-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-6 rounded-2xl border space-y-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xs uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Sidebar Filters</h3>
                    <button onClick={clearFilters} className="text-[10px] font-bold uppercase tracking-widest text-accent">Reset</button>
                  </div>

                  {/* Wishlist Toggle */}
                  <div className="space-y-3">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-accent">Wishlist</span>
                    <button
                      onClick={() => setShowWishlistOnly(!showWishlistOnly)}
                      className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors flex items-center justify-between"
                      style={{
                        background: showWishlistOnly ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                        color: showWishlistOnly ? 'var(--accent)' : 'var(--text-secondary)',
                      }}
                    >
                      <span>Show Wishlist Only</span>
                      <span className="text-[10px] font-bold bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-full">{wishlist.length}</span>
                    </button>
                  </div>

                  {/* Categories */}
                  <div className="space-y-3">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-accent">Category</span>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setSelectedCategory('')}
                        className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors"
                        style={{
                          background: !selectedCategory ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                          color: !selectedCategory ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                      >
                        All Categories
                      </button>
                      {categories.map(c => (
                        <button
                          key={c.id}
                          onClick={() => setSelectedCategory(c.id)}
                          className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                          style={{
                            background: selectedCategory === c.id ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                            color: selectedCategory === c.id ? 'var(--accent)' : 'var(--text-secondary)',
                          }}
                        >
                          <span>{c.icon}</span> {c.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div className="space-y-3">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-accent">Brands</span>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setSelectedBrand('')}
                        className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors"
                        style={{
                          background: !selectedBrand ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                          color: !selectedBrand ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                      >
                        All Brands
                      </button>
                      {brands.map(b => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedBrand(b.id)}
                          className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                          style={{
                            background: selectedBrand === b.id ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                            color: selectedBrand === b.id ? 'var(--accent)' : 'var(--text-secondary)',
                          }}
                        >
                          <span>{b.logo}</span> {b.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-3">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-accent">
                      Price: Rs {priceRange[1].toLocaleString()}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={700000}
                      step={5000}
                      value={priceRange[1]}
                      onChange={e => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full cursor-pointer"
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    <div className="flex justify-between text-[9px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                      <span>Rs 0</span>
                      <span>Rs 700k</span>
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="space-y-3">
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-accent">Availability</span>
                    <div className="space-y-1.5">
                      {[['all', 'Show All'], ['instock', 'In Stock Only'], ['outofstock', 'Out of Stock Only']].map(([val, label]) => (
                        <button
                          key={val}
                          onClick={() => setAvailability(val)}
                          className="w-full text-left text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors"
                          style={{
                              background: availability === val ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                              color: availability === val ? 'var(--accent)' : 'var(--text-secondary)',
                            }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Grid Products List */}
          <div className="flex-1 w-full">
            {filtered.length === 0 ? (
              <motion.div className="text-center py-20 border rounded-3xl p-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Catalog Items Match</h3>
                <p className="text-xs mb-6 max-w-sm mx-auto" style={{ color: 'var(--text-muted)' }}>We couldn't find matches. Try adjusting your query or resetting filters.</p>
                <button onClick={clearFilters} className="btn-premium-primary text-xs uppercase font-bold tracking-wider py-2.5 px-6">Reset Filters</button>
              </motion.div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'flex flex-col gap-4'
              }>
                {filtered.map((product, i) => (
                  <div key={product.id}>
                    {viewMode === 'grid' ? (
                      <ProductCard product={product} index={i} onQuickView={setSelectedProduct} />
                    ) : (
                      <ListProductCard product={product} onQuickView={setSelectedProduct} />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}

function ListProductCard({ product, onQuickView }) {
  return (
    <motion.div
      className="flex gap-4 p-4 rounded-2xl cursor-pointer border transition-all duration-300 hover:scale-[1.01]"
      style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
      whileHover={{ borderColor: 'var(--accent)', boxShadow: 'var(--shadow-md)' }}
      onClick={() => onQuickView(product)}
    >
      <img src={product.images[0]} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0 border" style={{ borderColor: 'var(--border)' }} />
      <div className="flex-grow min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-accent">{product.brand}</p>
            <h3 className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{product.name}</h3>
          </div>
          <div className="text-right shrink-0">
            <p className="font-black text-sm text-gradient">Rs {(product.discountPrice || product.price).toLocaleString()}</p>
            {product.discountPrice && <p className="text-[10px] line-through text-gray-500">Rs {product.price.toLocaleString()}</p>}
          </div>
        </div>
        <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>
      </div>
    </motion.div>
  );
}
