import React from "react";
import { motion } from "framer-motion";

// animations
const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const card = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const products = [
    {
        id: 1,
        name: "Kids T-Shirt",
        price: 299,
        img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
    },
    {
        id: 2,
        name: "Cute Frock",
        price: 599,
        img: "https://images.unsplash.com/photo-1520975682031-ae3b9f2c2a6c"
    },
    {
        id: 3,
        name: "Kids Jeans",
        price: 699,
        img: "https://images.unsplash.com/photo-1544441893-675973e31985"
    },
    {
        id: 4,
        name: "Party Dress",
        price: 899,
        img: "https://images.unsplash.com/photo-1519689680058-324335c77eba"
    },
    {
        id: 5,
        name: "Hoodie Set",
        price: 799,
        img: "https://images.unsplash.com/photo-1520975922322-8f5f6c0d1f47"
    },
    {
        id: 6,
        name: "Casual Wear",
        price: 499,
        img: "https://images.unsplash.com/photo-1520975958221-5b7a5d2c2c8d"
    }
];

const Kids = ({ addToCart }) => {
    return (
        <motion.div
            className="pt-24 px-4 md:px-10 bg-blue-50 min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-center mb-10 text-blue-500"
            >
                Kids Collection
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
                                className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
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

export default Kids;