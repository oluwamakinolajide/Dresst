import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

function ProductCard({ product }: { product: typeof MOCK_PRODUCTS[0] }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-lg mb-4">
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
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && <span className="bg-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">New</span>}
          {product.isTrending && <span className="bg-brand-500 text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">Trending</span>}
        </div>
      </div>
      <div>
        <h3 className="font-serif text-lg text-brand-900 line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-medium text-zinc-900">{formatCurrency(product.price)}</span>
          {product.originalPrice && (
            <span className="text-zinc-400 line-through text-sm">{formatCurrency(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function Home() {
  const trendingProducts = MOCK_PRODUCTS.filter(p => p.isTrending || p.isNew).slice(0, 4);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full bg-zinc-900 flex items-center justify-center">
        {/* Editorial Image - we'll use a strong moody image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?auto=format&fit=crop&q=80&w=2000" 
            alt="DRESST Fashion Campaign" 
            className="w-full h-full object-cover object-top opacity-50"
          />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif font-bold text-5xl md:text-7xl lg:text-[112px] leading-[0.88] tracking-tight mb-6"
          >
            DRESS SHARP.<br/>LIVE BOLD.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl font-light"
          >
            The Summer 2026 Collection. Uncompromising quality, crafted for those who define their own path.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-2 bg-white text-brand-900 px-8 py-4 rounded-full font-medium uppercase tracking-widest hover:bg-zinc-200 transition-colors"
            >
              Shop The Collection
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Layout (Split / Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-4xl md:text-5xl">Shop by Category</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/shop?gender=Women" className="group relative aspect-[4/5] overflow-hidden rounded-xl">
            <img 
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1000" 
              alt="Women" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-white font-serif text-3xl mb-2">Women</h3>
              <p className="text-white flex items-center gap-2 text-sm uppercase tracking-widest font-medium group-hover:gap-4 transition-all">
                Shop Now <ArrowRight size={16} />
              </p>
            </div>
          </Link>

          <div className="grid grid-rows-2 gap-4">
            <Link to="/shop?gender=Men" className="group relative overflow-hidden rounded-xl h-full">
              <img 
                src="https://images.unsplash.com/photo-1516826952800-9a421c6ba023?auto=format&fit=crop&q=80&w=1000" 
                alt="Men" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-white font-serif text-2xl mb-1">Men</h3>
                <p className="text-white flex items-center gap-1 text-xs uppercase tracking-widest font-medium group-hover:gap-3 transition-all">
                  Shop Now <ArrowRight size={14} />
                </p>
              </div>
            </Link>

            <div className="grid grid-cols-2 gap-4 h-full">
              <Link to="/shop?category=Bags" className="group relative overflow-hidden rounded-xl h-full">
                <img 
                  src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800" 
                  alt="Bags" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-serif text-xl mb-1">Bags</h3>
                </div>
              </Link>
              <Link to="/shop?category=Watches" className="group relative overflow-hidden rounded-xl h-full">
                <img 
                  src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800" 
                  alt="Watches" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-serif text-xl mb-1">Watches</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Carousel / Grid */}
      <section className="bg-brand-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl">Trending Now</h2>
              <p className="text-zinc-600 mt-2">What everyone is eyeing this week.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest font-medium border-b border-brand-900 pb-1 hover:text-brand-500 hover:border-brand-500 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium border-b border-brand-900 pb-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof / Magazine Features */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
             <img 
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000" 
              alt="Editorial" 
              className="w-full h-full object-cover"
            />
            {/* Trust badge floating */}
            <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl max-w-[250px] shadow-2xl">
              <div className="flex gap-1 text-brand-500 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm font-medium italic text-zinc-800">"The quality of the oversized linen blazer is unmatched. It's my new everyday staple."</p>
              <p className="text-xs text-zinc-500 mt-2 uppercase tracking-wide">— Sarah T.</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="font-serif text-5xl leading-tight">Crafted for those who demand more.</h2>
            <div className="w-12 h-1 bg-brand-500"></div>
            <p className="text-zinc-600 text-lg">We believe luxury shouldn't be inaccessible. By cutting out the middlemen and sourcing directly from ethical factories, we deliver premium quality at a fraction of the traditional retail markups.</p>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-4 border-b border-zinc-100 pb-4">
                <span className="font-serif text-2xl text-brand-500 italic font-bold">01</span>
                <div>
                  <h4 className="font-bold text-lg mb-1">Premium Materials</h4>
                  <p className="text-sm text-zinc-500">From Italian leathers to Mulberry silk.</p>
                </div>
              </li>
              <li className="flex items-center gap-4 border-b border-zinc-100 pb-4">
                <span className="font-serif text-2xl text-brand-500 italic font-bold">02</span>
                <div>
                  <h4 className="font-bold text-lg mb-1">Ethical Craftsmanship</h4>
                  <p className="text-sm text-zinc-500">Made in verified, fair-wage factories.</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="font-serif text-2xl text-brand-500 italic font-bold">03</span>
                <div>
                  <h4 className="font-bold text-lg mb-1">Radical Pricing</h4>
                  <p className="text-sm text-zinc-500">True luxury without the insane markups.</p>
                </div>
              </li>
            </ul>
            
            <Link to="/about" className="inline-block border border-brand-900 text-brand-900 px-8 py-3 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-brand-900 hover:text-white transition-colors mt-4">
              Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
