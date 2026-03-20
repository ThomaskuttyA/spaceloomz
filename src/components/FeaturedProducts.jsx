import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Plus } from 'lucide-react';

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-charcoal mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500"></div>
        
        {/* Hover WhatsApp Icon */}
        <div className="absolute bottom-4 right-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <a
            href={`https://wa.me/yournumber?text=I'm interested in ${product.name}`}
            className="flex items-center justify-center w-12 h-12 bg-gold-500 text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl"
          >
            <MessageCircle size={24} />
          </a>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-white/50">{product.collection}</p>
        <h3 className="text-2xl font-serif text-white">{product.name}</h3>
        <p className="text-gold-500 font-medium tracking-wider">{product.price}</p>
      </div>
    </motion.div>
  );
};

const FeaturedProducts = () => {
  const [showAll, setShowAll] = useState(false);

  const allProducts = [
    {
      id: 1,
      name: 'Noir Éternel',
      collection: 'Midnight Collection',
      price: '$320',
      image: '/assets/noir_eternel.png',
    },
    {
      id: 2,
      name: 'Golden Réverie',
      collection: 'Exotic Sands',
      price: '$380',
      image: '/assets/golden_reverie.png',
    },
    {
      id: 3,
      name: 'Rosé Velours',
      collection: 'Floral Essence',
      price: '$290',
      image: '/assets/rose_velours.png',
    },
    {
      id: 4,
      name: 'Oud Royale',
      collection: 'Ancient Woods',
      price: '$450',
      image: '/assets/oud_royale.png',
    },
    {
      id: 5,
      name: 'Crystal Dew',
      collection: 'Fresh Elements',
      price: '$275',
      image: '/assets/crystal_dew.png',
    },
    {
      id: 6,
      name: 'Velvet Amber',
      collection: 'Oriental Silk',
      price: '$340',
      image: '/assets/velvet_amber.png',
    },
  ];

  const displayedProducts = showAll ? allProducts : allProducts.slice(0, 3);

  return (
    <section className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif">Featured Fragrances</h2>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
        >
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAll && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <button 
              onClick={() => setShowAll(true)}
              className="group inline-flex items-center space-x-3 text-xs uppercase tracking-[0.3em] text-gold-500 hover:text-gold-200 transition-all duration-300"
            >
              <span className="border-b border-gold-500/30 pb-1">Explore More Products</span>
              <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
