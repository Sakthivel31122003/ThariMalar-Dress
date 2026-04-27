import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const ProductGrid = ({ searchTerm, addToCart }) => {
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter((product) => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 font-outfit">Featured Products</h2>
            <div className="w-24 h-1 bg-brand-purple rounded-full"></div>
          </div>
          {searchTerm && (
            <p className="text-gray-500 mt-4 md:mt-0">
              Showing results for "<span className="font-semibold text-brand-orange">{searchTerm}</span>" 
              ({filteredProducts.length})
            </p>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-400">No products found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <ProductCard product={product} addToCart={addToCart} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
