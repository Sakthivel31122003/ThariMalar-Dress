import React from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import printed1 from '../assets/printed1.webp'
import printed2 from '../assets/printed2.webp'
import printed3 from '../assets/printed3.jpg'
import printed4 from '../assets/printed4.webp'
import cus1 from '../assets/cus1.png'

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const card = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
};

const products = [
    {
        id: 1,
        name: "Custom Name Print Tee",
        price: 699,
        img: printed1,
    },
    {
        id: 2,
        name: "Couple Custom T-Shirt",
        price: 999,
        img: printed2,
    },
    {
        id: 3,
        name: "Photo Print T-Shirt",
        price: 799,
        img: printed3,
    },
    {
        id: 4,
        name: "Birthday Custom Tee",
        price: 899,
        img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb",
    },
    {
        id: 5,
        name: "Logo Print T-Shirt",
        price: 599,
        img: printed4,
    },
    {
        id: 6,
        name: "Minimal Custom Tee",
        price: 499,
        img: cus1,
    },
    {
        id: 6,
        name: "Minimal Custom Tee",
        price: 499,
        img: "https://images.unsplash.com/photo-1520975661595-6453be3f7070",
    },
];

const Customized = ({ addToCart }) => {
    return (
        <div className="pt-24 px-4 md:px-10 bg-gradient-to-b from-purple-50 to-orange-50 min-h-screen">

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-center mb-10 text-purple-600"
            >
                Customized T-Shirt Collection
            </motion.h1>

            {/* Subtitle */}
            <p className="text-center text-gray-600 mb-10">
                Design your own style — Name print, photo print & creative designs
            </p>

            {/* Grid */}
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
                        className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                    >
                        {/* Image */}
                        <div className="overflow-hidden">
                            <img
                                src={item.img}
                                alt={item.name}
                                className="h-56 w-full object-cover hover:scale-110 transition duration-500"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-4">
                            <h2 className="font-semibold text-lg">{item.name}</h2>
                            <p className="text-gray-600">₹{item.price}</p>

                            {/* Button */}
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => addToCart(item)}
                                className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                            >
                                Add to Cart
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
            <Footer />
        </div>
    );
};

export default Customized;