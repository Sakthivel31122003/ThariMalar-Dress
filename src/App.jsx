import React, { useState, useEffect } from 'react';
import { Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import Offers from './components/Offers';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Login from './Login';
import Register from './Register';
import Women from './dress/Womens';
import Men from './dress/Mens';
import Kids from './dress/Kids';
import Customize from './dress/Customized';

function Home({
  searchTerm,
  addToCart
}) {
  return (
    <>
      <Hero />
      <Categories />
      <ProductGrid searchTerm={searchTerm} addToCart={addToCart} />
      <Offers />
      <Footer />
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.id === product.id);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartItemCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen flex flex-col">

      {/* Navbar ALWAYS OUTSIDE ROUTES */}
      <Navbar
        cartItemCount={cartItemCount}
        setIsCartOpen={setIsCartOpen}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* ROUTES ONLY FOR PAGE CONTENT */}
      <Routes>

        <Route path="/home" element={
          <Home
            searchTerm={searchTerm}
            addToCart={addToCart}
          />
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/women" element={<Women addToCart={addToCart} />} />
        <Route path="/mens" element={<Men addToCart={addToCart} />} />
        <Route path="/kids" element={<Kids addToCart={addToCart} />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/customized" element={<Customize addToCart={addToCart} />} />

      </Routes>

      {/* CART ALWAYS OUTSIDE ROUTES */}
      <CartSidebar
        isOpen={isCartOpen}
        setIsOpen={setIsCartOpen}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

    </div>
  );
}

export default App;