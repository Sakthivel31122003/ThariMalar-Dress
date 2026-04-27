import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            alert("Fill all fields");
            return;
        }

        localStorage.setItem("user", JSON.stringify(form));

        alert("Register success 🎉");

        navigate("/login");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-100 to-purple-100">

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-2xl w-96"
            >

                <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
                    Create Account
                </h2>

                <form onSubmit={handleRegister} className="space-y-4">

                    <input
                        name="name"
                        placeholder="Name"
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <input
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
                    >
                        Register
                    </motion.button>

                </form>

                {/* 👇 LOGIN LINK */}
                <p className="text-center text-sm mt-4 text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="text-purple-600 font-semibold hover:underline">
                        Login
                    </Link>
                </p>

            </motion.div>

        </div>
    );
};

export default Register;