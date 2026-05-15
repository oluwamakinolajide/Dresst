import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { formatCurrency, cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronRight, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function Checkout() {
  const { cart, getCartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1); // 1: Info/Shipping, 2: Payment/Success
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal > 50000 ? 0 : 3500;
  const total = subtotal + shipping;

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    
    // Simulate payment processing
    const promise = new Promise((resolve) => setTimeout(resolve, 2000));
    toast.promise(promise, {
      loading: 'Processing payment secure gateway...',
      success: 'Payment successful!',
      error: 'Payment failed.',
    });

    promise.then(() => {
      setIsSuccess(true);
      clearCart();
    });
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="font-serif text-3xl mb-4">Your cart is empty</h2>
        <p className="text-zinc-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button 
          onClick={() => navigate('/shop')}
          className="bg-brand-900 text-white px-8 py-3 rounded-full font-medium"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="flex justify-center mb-6 text-brand-500">
          <CheckCircle2 size={80} strokeWidth={1} />
        </div>
        <h1 className="font-serif text-4xl mb-4">Order Confirmed</h1>
        <p className="text-zinc-600 mb-2">Thank you for your purchase. Your order number is <strong>#DRS-{Math.floor(Math.random() * 100000)}</strong>.</p>
        <p className="text-zinc-600 mb-8">We've sent a confirmation email with your order details and tracking info.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-brand-900 text-white px-8 py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Breadcrumb / Steps */}
        <div className="flex items-center gap-2 text-sm font-medium mb-8">
          <span className={cn(step >= 1 ? "text-brand-900" : "text-zinc-400")}>Shipping</span>
          <ChevronRight size={16} className="text-zinc-400" />
          <span className={cn(step >= 2 ? "text-brand-900" : "text-zinc-400")}>Payment</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Form Area */}
          <div className="lg:col-span-7">
            <form onSubmit={handleComplete} className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-zinc-100">
              
              {step === 1 ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="font-serif text-2xl">Contact Information</h2>
                  <div className="space-y-4">
                    <input type="email" placeholder="Email address" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-brand-900 rounded border-zinc-300 focus:ring-brand-900" defaultChecked />
                      <span className="text-sm text-zinc-600">Email me with news and offers</span>
                    </label>
                  </div>

                  <h2 className="font-serif text-2xl pt-4">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First name" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <input type="text" placeholder="Last name" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <input type="text" placeholder="Address" required className="col-span-2 w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <input type="text" placeholder="Apartment, suite, etc. (optional)" className="col-span-2 w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <input type="text" placeholder="City" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <select required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900 bg-white">
                      <option value="">State / Province</option>
                      <option value="Lagos">Lagos</option>
                      <option value="Abuja">Abuja</option>
                      <option value="Rivers">Rivers</option>
                      <option value="Other">Other</option>
                    </select>
                    <input type="text" placeholder="Postal code" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    <input type="tel" placeholder="Phone" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button type="submit" className="bg-brand-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-800 transition-colors uppercase tracking-widest text-sm w-full md:w-auto">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="border border-zinc-200 rounded-md p-4 bg-zinc-50 mb-8">
                     <div className="flex justify-between items-center pb-4 border-b border-zinc-200">
                        <div className="text-sm"><span className="text-zinc-500 mr-2">Contact</span> user@example.com</div>
                        <button type="button" onClick={() => setStep(1)} className="text-xs font-medium underline">Change</button>
                     </div>
                     <div className="flex justify-between items-center pt-4">
                        <div className="text-sm"><span className="text-zinc-500 mr-2">Ship to</span> 123 Fashion Ave, Lagos</div>
                        <button type="button" onClick={() => setStep(1)} className="text-xs font-medium underline">Change</button>
                     </div>
                  </div>

                  <h2 className="font-serif text-2xl flex items-center gap-2">
                    Payment <ShieldCheck size={24} className="text-green-600" />
                  </h2>
                  <p className="text-sm text-zinc-500">All transactions are secure and encrypted.</p>
                  
                  <div className="border border-zinc-200 rounded-md divide-y divide-zinc-200 overflow-hidden">
                    {/* Card Option */}
                    <label className="flex items-center gap-4 p-4 cursor-pointer bg-brand-100/30">
                      <input type="radio" name="payment" className="w-4 h-4 text-brand-900 border-zinc-300 focus:ring-brand-900" defaultChecked />
                      <span className="font-medium">Credit / Debit Card (Paystack)</span>
                      <div className="ml-auto flex gap-1">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/1200px-Visa.svg.png" className="h-6 object-contain" alt="Visa" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1200px-Mastercard-logo.svg.png" className="h-6 object-contain" alt="MC" />
                      </div>
                    </label>
                    <div className="p-4 bg-zinc-50 space-y-4">
                       <input type="text" placeholder="Card number" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                       <div className="grid grid-cols-2 gap-4">
                         <input type="text" placeholder="Expiration date (MM / YY)" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                         <input type="text" placeholder="Security code" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                       </div>
                       <input type="text" placeholder="Name on card" required className="w-full px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900" />
                    </div>

                    {/* Transfer Option */}
                    <label className="flex items-center gap-4 p-4 cursor-pointer">
                      <input type="radio" name="payment" className="w-4 h-4 text-brand-900 border-zinc-300 focus:ring-brand-900" />
                      <span className="font-medium">Bank Transfer</span>
                    </label>

                    {/* COD Option */}
                    <label className="flex items-center gap-4 p-4 cursor-pointer">
                      <input type="radio" name="payment" className="w-4 h-4 text-brand-900 border-zinc-300 focus:ring-brand-900" />
                      <span className="font-medium">Pay on Delivery</span>
                    </label>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button type="button" onClick={() => setStep(1)} className="text-sm font-medium hover:underline text-zinc-600">
                      Return to shipping
                    </button>
                    <button type="submit" className="bg-brand-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-800 transition-colors uppercase tracking-widest text-sm w-full md:w-auto">
                      Pay {formatCurrency(total)}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-100 shadow-sm sticky top-28">
              <h3 className="font-serif text-xl mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto">
                {cart.map(item => (
                  <div key={item.cartItemId} className="flex gap-4">
                    <div className="relative w-16 h-20 rounded-md overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-brand-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold z-10 border border-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <span className="font-medium text-sm line-clamp-1">{item.name}</span>
                      <span className="text-xs text-zinc-500">{item.selectedColor} / {item.selectedSize}</span>
                    </div>
                    <div className="flex items-center text-sm font-medium">
                       {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-6 flex gap-2">
                <input type="text" placeholder="Gift card or discount code" className="flex-1 px-4 py-3 border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-900 text-sm" />
                <button className="bg-zinc-200 text-zinc-800 px-4 py-3 rounded-md font-medium text-sm hover:bg-zinc-300">Apply</button>
              </div>

              <div className="space-y-3 text-sm text-zinc-600 border-t border-zinc-200 pt-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-zinc-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-zinc-900">{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                </div>
                {shipping > 0 && (
                   <p className="text-xs text-brand-500">Spend {formatCurrency(50000 - subtotal)} more to get free shipping.</p>
                )}
                <div className="flex justify-between border-t border-zinc-200 pt-4 mt-4 text-base">
                  <span className="font-bold text-zinc-900">Total</span>
                  <span className="font-bold text-zinc-900">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
