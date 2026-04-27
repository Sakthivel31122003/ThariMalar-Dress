import React from 'react';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-brand-purple text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => addToCart(product)}
            className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-brand-orange text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-orange-light active:scale-95"
          >
            <ShoppingBag size={18} /> Add to Cart
          </button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-extrabold text-brand-purple">₹{product.price.toFixed(2)}</span>
          {/* Mobile Add to cart (visible only on small screens without hover) */}
          <button
            onClick={() => addToCart(product)}
            className="md:hidden bg-brand-orange text-white p-2 rounded-full active:scale-95"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
