import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Animation-kaga

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem("user"));

        if (user && user.email === form.email && user.password === form.password) {
            localStorage.setItem("isLoggedIn", "true");
            navigate("/home");
        } else {
            alert("Invalid login details! ❌");
        }
    };

    return (
        <div className="min-h-screen  flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 p-4">
            {/* Container with Animation */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-3xl mt-20 shadow-2xl w-full max-w-md border border-white"
            >
                {/* Logo or Icon Placeholder */}


                <h2 className="text-3xl font-extrabold text-gray-800 mb-2 text-center tracking-tight">
                    Welcome Back
                </h2>
                <p className="text-gray-500 text-center mb-8 text-sm">Please enter your details to sign in</p>

                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Email Input */}
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600 uppercase ml-1">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            required
                            placeholder="name@company.com"
                            onChange={handleChange}
                            className="w-full border-2 border-gray-100 p-3 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50/50 transition-all duration-200 bg-gray-50/50"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600 uppercase ml-1">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            placeholder="••••••••"
                            onChange={handleChange}
                            className="w-full border-2 border-gray-100 p-3 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50/50 transition-all duration-200 bg-gray-50/50"
                        />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
                            <input type="checkbox" className="accent-orange-500" /> Remember me
                        </label>
                        <a href="#" className="text-orange-500 font-bold hover:underline">Forgot Password?</a>
                    </div>

                    {/* Animated Login Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition-all duration-300 mt-4"
                    >
                        Sign In
                    </motion.button>
                </form>

                <p className="text-center mt-8 text-gray-500 text-sm">
                    Don't have an account?
                    <span className="text-orange-500 font-bold cursor-pointer hover:underline ml-1">Create one</span>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;