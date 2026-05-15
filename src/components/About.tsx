import React from 'react';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] bg-zinc-900 flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e07?auto=format&fit=crop&q=80&w=2000" 
            alt="About DRESST" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="font-serif text-5xl md:text-7xl mb-6"
           >
             The DRESST Protocol
           </motion.h1>
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-lg md:text-xl text-zinc-300 font-light leading-relaxed"
           >
             We stripped away the noise, the middlemen, and the insane markups to bring you pure, uncompromising luxury.
           </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-24 space-y-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
           <div>
              <h2 className="font-serif text-3xl mb-4">Born in Lagos. Scaled Globally.</h2>
              <p className="text-zinc-600 leading-relaxed mb-4">
                DRESST was born out of a frustration with the modern fashion industry. You either paid exorbitant prices for the logo, or you settled for fast fashion that fell apart after two washes.
              </p>
              <p className="text-zinc-600 leading-relaxed">
                We imagined a third way. By forging direct relationships with the same factories that produce for heritage luxury houses, we created a supply chain that puts quality first and ego last.
              </p>
           </div>
           <div className="aspect-square bg-zinc-100 rounded-xl overflow-hidden">
               <img src="https://images.unsplash.com/photo-1558769132-cb1fac08f04b?auto=format&fit=crop&q=80&w=800" alt="Factory" className="w-full h-full object-cover grayscale" />
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
           <div className="md:order-2">
              <h2 className="font-serif text-3xl mb-4">Ethical by Design</h2>
              <p className="text-zinc-600 leading-relaxed mb-4">
                Sustainability isn't a marketing buzzword for us; it's a structural requirement. We use deadstock fabrics, organic cotton, and vegetable-tanned leathers.
              </p>
              <p className="text-zinc-600 leading-relaxed">
                Our factory partners are vetted for fair wages and safe working conditions. If they don't meet the standard, we don't work with them. Period.
              </p>
           </div>
           <div className="aspect-square bg-zinc-100 rounded-xl overflow-hidden md:order-1">
               <img src="https://images.unsplash.com/photo-1605289982774-9a6fef564df8?auto=format&fit=crop&q=80&w=800" alt="Material" className="w-full h-full object-cover grayscale" />
           </div>
        </div>
      </section>
    </div>
  );
}
