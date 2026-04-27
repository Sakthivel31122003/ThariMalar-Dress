import React from "react";
import { motion } from "framer-motion";
import party from '../assets/partygown.webp'
import casuls from '../assets/casul.webp'

// smoother animation settings
const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            ease: "easeOut"
        }
    }
};

const card = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

const imageAnim = {
    hover: { scale: 1.08 }
};

const products = [
    {
        id: 1,
        name: "Elegant Saree",
        price: 1599,
        img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
    },
    {
        id: 2,
        name: "Designer Kurti",
        price: 899,
        img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
    },
    {
        id: 3,
        name: "Party Gown",
        price: 2499,
        img: party
    },
    {
        id: 4,
        name: "Modern Top",
        price: 699,
        img: "https://images.unsplash.com/photo-1520975661595-6453be3f7070"
    },
    {
        id: 5,
        name: "Ethnic Dress",
        price: 1299,
        img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03"
    },
    {
        id: 6,
        name: "Casual Wear",
        price: 799,
        img: casuls
    }
];

const Womens = ({ addToCart }) => {
    return (
        <motion.div
            className="pt-24 px-4 md:px-10 bg-pink-50 min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-center mb-10 text-pink-500"
            >
                Women's Collection
            </motion.h1>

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
                        whileHover={{
                            y: -8,
                            transition: { duration: 0.2 }
                        }}
                        className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                        {/* Image */}
                        <motion.div className="overflow-hidden">
                            <motion.img
                                src={item.img}
                                alt={item.name}
                                className="h-56 w-full object-cover"
                                whileHover="hover"
                                variants={imageAnim}
                                transition={{ duration: 0.4 }}
                            />
                        </motion.div>

                        {/* Content */}
                        <div className="p-4">
                            <h2 className="font-semibold text-lg">{item.name}</h2>
                            <p className="text-gray-600">₹{item.price}</p>

                            {/* Button */}
                            <motion.button
                                whileTap={{ scale: 0.92 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => addToCart(item)}
                                className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
                            >
                                Add to Cart
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default Womens;