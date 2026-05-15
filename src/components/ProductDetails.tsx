import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data/products';
import { formatCurrency, cn } from '../lib/utils';
import { useStore } from '../store/useStore';
import { Heart, Truck, RefreshCw, ShieldCheck, Star } from 'lucide-react';
import toast from 'react-hot-toast';

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0]; // fallback for demo
  
  const { addToCart, toggleWishlist, wishlist } = useStore();
  
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
      selectedColor,
      selectedSize,
    });
    toast.success('Added to cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="text-sm text-zinc-500 flex gap-2 uppercase tracking-widest mb-8">
        <a href="/" className="hover:text-brand-900">Home</a>
        <span>/</span>
        <a href={`/shop?category=${product.category}`} className="hover:text-brand-900">{product.category}</a>
        <span>/</span>
        <span className="text-brand-900 font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
        {/* Images */}
        <div className="flex flex-col-reverse md:flex-row gap-4 h-full">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible w-full md:w-20 shrink-0">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={cn(
                  "w-20 aspect-[3/4] border-2 overflow-hidden shrink-0",
                  selectedImage === img ? "border-brand-900" : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          {/* Main Image */}
          <div className="flex-1 bg-zinc-100 relative aspect-[3/4] md:aspect-auto">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {product.stock < 10 && (
              <div className="absolute top-4 left-4 bg-red-100 text-red-800 text-xs px-3 py-1 font-bold uppercase tracking-widest">
                Almost Gone - Only {product.stock} Left
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h1 className="font-serif text-4xl md:text-5xl mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1 text-brand-500">
                {[1,2,3,4,5].map(i => (
                   <Star key={i} size={16} fill={i <= Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={i <= Math.floor(product.rating) ? 0 : 1} />
                ))}
              </div>
              <span className="text-sm text-zinc-500 hover:underline cursor-pointer">{product.reviews} Reviews</span>
            </div>
            <div className="flex items-center gap-3 text-2xl">
              <span className="font-medium">{formatCurrency(product.price)}</span>
              {product.originalPrice && (
                <span className="text-zinc-400 line-through text-lg">{formatCurrency(product.originalPrice)}</span>
              )}
            </div>
          </div>

          <p className="text-zinc-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-6 mb-8">
            {/* Colors */}
            <div>
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="font-medium uppercase tracking-wide">Color: <span className="text-zinc-500">{selectedColor}</span></span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "px-4 py-2 border text-sm font-medium transition-all",
                      selectedColor === color ? "border-brand-900 bg-brand-900 text-white" : "border-zinc-200 hover:border-zinc-400 bg-white"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="font-medium uppercase tracking-wide">Size: <span className="text-zinc-500">{selectedSize}</span></span>
                <button className="text-brand-500 hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-14 px-3 py-2 border text-sm font-medium transition-all",
                      selectedSize === size ? "border-brand-900 bg-brand-900 text-white" : "border-zinc-200 hover:border-zinc-400 bg-white"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div>
               <span className="font-medium uppercase tracking-wide text-sm block mb-2">Quantity</span>
               <div className="flex items-center border border-zinc-200 w-fit">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-zinc-50 transition-colors"
                  >-</button>
                  <span className="px-4 py-2 text-sm w-12 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-zinc-50 transition-colors"
                  >+</button>
                </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-brand-900 py-4 text-white uppercase tracking-widest font-medium hover:bg-zinc-800 transition-colors shadow-lg hover:shadow-xl"
            >
              Add To Cart
            </button>
            <button
              onClick={() => {
                toggleWishlist(product.id);
                toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
              }}
              className="p-4 border border-zinc-200 hover:bg-zinc-50 transition-colors flex items-center justify-center group"
              aria-label="Wishlist"
            >
              <Heart size={24} className={cn("transition-colors", isWishlisted ? "fill-brand-500 text-brand-500" : "text-zinc-400 group-hover:text-brand-900")} />
            </button>
          </div>
          
          {/* Trust Guarantees */}
          <div className="border-t border-b border-zinc-200 py-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-600">
            <div className="flex items-center gap-3">
              <Truck size={20} className="text-brand-500" />
              <span>Free Express Delivery over ₦50k</span>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw size={20} className="text-brand-500" />
              <span>Free 30-Day Returns</span>
            </div>
            <div className="flex items-center gap-3">
               <ShieldCheck size={20} className="text-brand-500" />
               <span>1 Year Premium Warranty</span>
            </div>
             <div className="flex items-centergap-3">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/1200px-Visa.svg.png" className="h-4 object-contain grayscale opacity-60" alt="Visa" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1200px-Mastercard-logo.svg.png" className="h-4 object-contain grayscale opacity-60 ml-2" alt="MC" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png" className="h-4 object-contain grayscale opacity-60 ml-2" alt="PayPal" />
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Products */}
      <div className="border-t border-zinc-200 pt-16">
        <h2 className="font-serif text-3xl mb-8">You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
           {MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map(p => (
              <div key={p.id} className="group flex flex-col">
                  <a href={`/product/${p.id}`} className="relative aspect-[3/4] overflow-hidden bg-zinc-100 mb-4">
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                    />
                  </a>
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-serif text-lg text-brand-900 line-clamp-1 group-hover:underline">
                      <a href={`/product/${p.id}`}>{p.name}</a>
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-medium text-zinc-900">{formatCurrency(p.price)}</span>
                    </div>
                  </div>
                </div>
           ))}
        </div>
      </div>
      
      {/* Sticky Mobile Add to Cart */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 p-4 z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button
          onClick={handleAddToCart}
          className="w-full bg-brand-900 py-3 text-white uppercase tracking-widest font-medium"
        >
          Add To Cart • {formatCurrency(product.price)}
        </button>
      </div>
    </div>
  );
}
