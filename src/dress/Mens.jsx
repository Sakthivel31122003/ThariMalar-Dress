import React from "react";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import denim from '../assets/denim.webp'
import hoodie from '../assets/hoodie.webp'

// animation variants
const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const card = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const products = [
    {
        id: 1,
        name: "Classic Shirt",
        price: 799,
        img: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
    },
    {
        id: 2,
        name: "Casual T-Shirt",
        price: 499,
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        id: 3,
        name: "Denim Jacket",
        price: 1499,
        img: denim
    },
    {
        id: 4,
        name: "Formal Shirt",
        price: 999,
        img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
    },
    {
        id: 5,
        name: "Hoodie",
        price: 1299,
        img: hoodie
    },
    {
        id: 6,
        name: "Jeans",
        price: 1199,
        img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    }
];

const Mens = ({ addToCart }) => {
    return (
        <motion.div
            className="pt-24 px-4 md:px-10 bg-gray-50 min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-center mb-10 text-orange-500"
            >
                Men's Collection
            </motion.h1>

            {/* Product Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
                {products.map((item) => (
                    <motion.div
                        key={item.id}
                        variants={card}
                        whileHover={{ scale: 1.05 }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden"
                    >
                        {/* Image */}
                        <img
                            src={item.img}
                            alt={item.name}
                            className="h-56 w-full object-cover"
                        />

                        {/* Content */}
                        <div className="p-4">
                            <h2 className="font-semibold text-lg">{item.name}</h2>
                            <p className="text-gray-600">₹{item.price}</p>

                            {/* Button */}
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => addToCart(item)}
                                className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
                            >
                                Add to Cart
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Footer */}
            <div className="mt-16">
                <Footer />
            </div>
        </motion.div>
    );
};

export default Mens;