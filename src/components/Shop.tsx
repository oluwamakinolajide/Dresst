import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { MOCK_PRODUCTS, Product, Gender, Category } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setFilterOpen] = useState(false);
  const { addToCart } = useStore();

  const genderFilter = searchParams.get('gender') as Gender | null;
  const categoryFilter = searchParams.get('category') as Category | null;
  const sortOption = searchParams.get('sort') || 'newest';

  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS];
    if (genderFilter) result = result.filter(p => p.gender === genderFilter || p.gender === 'Unisex');
    if (categoryFilter) result = result.filter(p => p.category === categoryFilter);

    if (sortOption === 'price_asc') result.sort((a, b) => a.price - b.price);
    if (sortOption === 'price_desc') result.sort((a, b) => b.price - a.price);
    if (sortOption === 'rating') result.sort((a, b) => b.rating - a.rating);
    // newest is default, roughly we can just use ID order or assume MOCK is newest first

    return result;
  }, [genderFilter, categoryFilter, sortOption]);

  const updateParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(key, value);
    else newParams.delete(key);
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="text-sm text-zinc-500 flex gap-2 uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-brand-900">Home</Link>
            <span>/</span>
            <span className="text-brand-900 font-medium">Shop</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl">
            {genderFilter || categoryFilter || 'All Products'}
          </h1>
          <p className="text-zinc-500 mt-2">{filteredProducts.length} items found</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center gap-2 border border-zinc-200 px-4 py-2 rounded-full text-sm font-medium"
          >
            <Filter size={16} /> Filters
          </button>
          
          <select 
            className="border border-zinc-200 px-4 py-2 rounded-full text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-500 bg-white"
            value={sortOption}
            onChange={(e) => updateParams('sort', e.target.value)}
          >
            <option value="newest">Featured & Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {(isFilterOpen || window.innerWidth >= 768) && (
            <motion.aside 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full md:w-64 shrink-0 space-y-8 md:block overflow-hidden"
            >
              <div>
                <h3 className="font-serif text-lg border-b border-zinc-200 pb-2 mb-4">Gender</h3>
                <div className="space-y-2">
                  {['Men', 'Women', 'Unisex'].map(g => (
                    <label key={g} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="gender" 
                        checked={genderFilter === g}
                        onChange={() => updateParams('gender', g)}
                        className="w-4 h-4 text-brand-900 border-zinc-300 focus:ring-brand-900 cursor-pointer"
                      />
                      <span className="text-zinc-600 group-hover:text-brand-900 transition-colors">{g}</span>
                    </label>
                  ))}
                  {genderFilter && (
                    <button onClick={() => updateParams('gender', null)} className="text-xs text-brand-500 mt-2 uppercase tracking-wide">Clear</button>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg border-b border-zinc-200 pb-2 mb-4">Category</h3>
                <div className="space-y-2">
                  {['Clothing', 'Bags', 'Watches'].map(c => (
                    <label key={c} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category" 
                        checked={categoryFilter === c}
                        onChange={() => updateParams('category', c)}
                        className="w-4 h-4 text-brand-900 border-zinc-300 focus:ring-brand-900 cursor-pointer"
                      />
                      <span className="text-zinc-600 group-hover:text-brand-900 transition-colors">{c}</span>
                    </label>
                  ))}
                  {categoryFilter && (
                     <button onClick={() => updateParams('category', null)} className="text-xs text-brand-500 mt-2 uppercase tracking-wide">Clear</button>
                  )}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <h3 className="text-xl font-serif mb-2">No products found</h3>
              <p className="text-zinc-500">Try adjusting your filters or browsing all products.</p>
              <button onClick={() => setSearchParams(new URLSearchParams())} className="mt-6 border border-brand-900 px-6 py-2 rounded-full hover:bg-brand-900 hover:text-white transition-colors">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col">
                  <Link to={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-lg mb-4">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                    />
                    {product.images[1] && (
                      <img 
                        src={product.images[1]} 
                        alt={`${product.name} alternate view`} 
                        className="absolute inset-0 object-cover w-full h-full opacity-0 transform transition-opacity duration-500 group-hover:opacity-100"
                      />
                    )}
                    
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hidden md:block z-20">
                       <button 
                         onClick={(e) => {
                           e.preventDefault();
                           addToCart({
                             ...product,
                             quantity: 1,
                             selectedColor: product.colors[0],
                             selectedSize: product.sizes[0]
                           });
                         }}
                         className="w-full bg-white text-brand-900 py-3 rounded-full font-medium shadow-lg hover:bg-brand-900 hover:text-white transition-colors uppercase tracking-widest text-xs"
                       >
                         Quick Add
                       </button>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                      {product.isNew && <span className="bg-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">New</span>}
                      {product.isTrending && <span className="bg-brand-500 text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">Trending</span>}
                    </div>
                  </Link>
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-serif text-lg text-brand-900 line-clamp-1 group-hover:underline">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-medium text-zinc-900">{formatCurrency(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-zinc-400 line-through text-sm">{formatCurrency(product.originalPrice)}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
