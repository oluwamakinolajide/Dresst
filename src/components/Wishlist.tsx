import React from 'react';
import { useStore } from '../store/useStore';
import { MOCK_PRODUCTS } from '../data/products';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../lib/utils';
import { X, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

export function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  
  const wishlistProducts = MOCK_PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[60vh]">
      <h1 className="font-serif text-4xl mb-8">Your Wishlist</h1>
      
      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20 bg-zinc-50 rounded-xl border border-zinc-100">
           <h2 className="text-xl font-serif mb-2">Your wishlist is empty</h2>
           <p className="text-zinc-500 mb-6">Save items you love to build your perfect collection.</p>
           <Link to="/shop" className="inline-block bg-brand-900 text-white px-8 py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors">
              Continue Shopping
           </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 object-cover">
          {wishlistProducts.map(product => (
            <div key={product.id} className="group flex flex-col relative border border-zinc-100 p-4 rounded-xl hover:shadow-lg transition-shadow">
               <button 
                  onClick={(e) => {
                     e.preventDefault();
                     toggleWishlist(product.id);
                  }}
                  className="absolute top-6 right-6 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-zinc-100 text-zinc-500"
               >
                  <X size={16} />
               </button>
               <Link to={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-lg mb-4">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" />
               </Link>
               <div className="flex-1 flex flex-col">
                  <h3 className="font-serif text-lg text-brand-900 line-clamp-1 mb-1">{product.name}</h3>
                  <div className="text-zinc-900 font-medium mb-4">{formatCurrency(product.price)}</div>
                  <button 
                    onClick={() => {
                       addToCart({
                           ...product,
                           quantity: 1,
                           selectedColor: product.colors[0],
                           selectedSize: product.sizes[0]
                       });
                       toast.success('Added to cart');
                    }}
                    className="mt-auto flex items-center justify-center gap-2 w-full border border-brand-900 py-2 rounded-full font-medium text-brand-900 hover:bg-brand-900 hover:text-white transition-colors"
                  >
                     <ShoppingBag size={16} /> Quick Add
                  </button>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
