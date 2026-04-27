import React from 'react';
import { motion } from 'framer-motion';

const Offers = () => {
  return (
    <section id="offers" className="py-20 bg-brand-purple relative overflow-hidden">
      {/* Abstract Background Patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-purple-light rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-brand-orange to-brand-orange-light rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl overflow-hidden relative"
        >
          {/* Discount Badge */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full flex items-center justify-center rotate-12">
            <span className="text-4xl font-black text-white/90 -rotate-12">50%<br/>OFF</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-6 font-outfit uppercase tracking-wider">
            Mega Summer Sale
          </h2>
          <p className="text-xl md:text-2xl mb-10 font-medium text-white/90 max-w-2xl mx-auto">
            Get up to 50% off on all premium collections. Upgrade your wardrobe with Tharimalar's exclusive designs today!
          </p>
          <button className="bg-white text-brand-orange px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            Claim Offer Now
          </button>
          <p className="mt-6 text-sm text-white/70">Limited time offer. Terms & conditions apply.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Offers;
