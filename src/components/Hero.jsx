import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { assets } from '../data/products';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={assets?.heroBanner || "https://via.placeholder.com/1500x800"}
          alt="Fashion Models"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center md:text-left flex flex-col md:items-start items-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-white"
        >
          <span className="uppercase tracking-widest text-brand-orange font-semibold mb-4 block">
            New Collection 2026
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight font-outfit">
            Trendy Styles for <br className="hidden md:block" /> Every Occasion
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl">
            Discover the latest fashion trends. Premium clothing for Women, Men, and Kids. Elevate your wardrobe with Tharimalar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">

            {/* Shop Now → Mens Page */}
            <button
              onClick={() => navigate("/mens")}
              className="btn-primary cursor-pointer"
            >
              Shop Now
            </button>

            {/* Offers Page */}
            <button
              onClick={() => navigate("/offers")}
              className="btn-secondary cursor-pointer"
            >
              Explore Offers
            </button>

          </div>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,115.8,188.94,98.58,247.05,81.36,290.73,63.1,321.39,56.44Z"
            className="fill-gray-50"
          ></path>
        </svg>
      </div>

    </section>
  );
};

export default Hero;