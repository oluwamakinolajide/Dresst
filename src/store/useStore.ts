import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[]; // Product IDs
  isCartOpen: boolean;
  
  // Actions
  addToCart: (item: Omit<CartItem, 'cartItemId'>) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  
  toggleWishlist: (productId: string) => void;
  
  setCartOpen: (isOpen: boolean) => void;
  
  getCartTotal: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,

      addToCart: (item) => set((state) => {
        const existingItem = state.cart.find(
          (c) => c.id === item.id && c.selectedColor === item.selectedColor && c.selectedSize === item.selectedSize
        );

        if (existingItem) {
          return {
            cart: state.cart.map((c) =>
              c.cartItemId === existingItem.cartItemId
                ? { ...c, quantity: c.quantity + item.quantity }
                : c
            ),
            isCartOpen: true,
          };
        }

        return {
          cart: [...state.cart, { ...item, cartItemId: Math.random().toString(36).substr(2, 9) }],
          isCartOpen: true,
        };
      }),

      removeFromCart: (cartItemId) => set((state) => ({
        cart: state.cart.filter((c) => c.cartItemId !== cartItemId)
      })),

      updateQuantity: (cartItemId, quantity) => set((state) => ({
        cart: state.cart.map((c) => 
          c.cartItemId === cartItemId ? { ...c, quantity: Math.max(1, quantity) } : c
        )
      })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) => set((state) => {
        const exists = state.wishlist.includes(productId);
        if (exists) {
          return { wishlist: state.wishlist.filter(id => id !== productId) };
        }
        return { wishlist: [...state.wishlist, productId] };
      }),

      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      }
    }),
    {
      name: 'dresst-storage',
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }), // Only persist cart and wishlist
    }
  )
);
