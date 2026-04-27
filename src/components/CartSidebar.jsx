import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

const CartSidebar = ({
  isOpen,
  setIsOpen,
  cartItems,
  updateQuantity,
  removeFromCart
}) => {

  const [showDelivery, setShowDelivery] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const totalAmount = cartItems.reduce(
    (t, i) => t + i.price * i.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setShowDelivery(true);
    setSuccess(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Fill all delivery details");
      return;
    }

    const order = {
      user: form,
      items: cartItems,
      total: totalAmount,
      date: new Date().toISOString(),
      status: "success"
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));

    setShowDelivery(false);
    setSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <div
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setIsOpen(false)}
          />

          {/* CART */}
          <div className="fixed right-0 top-0 w-full max-w-md h-full bg-white z-[70] flex flex-col">

            {/* HEADER */}
            <div className="p-5 flex justify-between border-b">
              <h2 className="font-bold flex items-center gap-2">
                <ShoppingBag /> Cart
              </h2>
              <button onClick={() => setIsOpen(false)}>
                <X />
              </button>
            </div>

            {/* ITEMS */}
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-3 border p-2 mb-3 rounded">
                  <img src={item.img} className="w-14 h-14 object-cover rounded" />

                  <div className="flex-1">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="flex gap-2 items-center mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus size={16} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <button onClick={() => removeFromCart(item.id)}>
                    <Trash2 color="red" />
                  </button>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <div className="p-4 border-t">
              <h3 className="font-bold mb-2">
                Total: ₹{totalAmount}
              </h3>

              <button
                onClick={handleCheckout}
                className="w-full bg-orange-500 text-white py-3 rounded"
              >
                Proceed to Checkout
              </button>

              {success && (
                <p className="text-green-600 mt-2 text-center font-semibold">
                  🎉 Order Placed Successfully!
                </p>
              )}
            </div>
          </div>

          {/* ================= DELIVERY POPUP ================= */}
          {showDelivery && (
            <div className="fixed inset-0 bg-black/60 z-[80] flex items-center justify-center">

              <div className="bg-white p-6 rounded-xl w-[320px]">

                <h2 className="text-xl font-bold mb-4">
                  Delivery Details
                </h2>

                <input
                  name="name"
                  placeholder="Name"
                  onChange={handleChange}
                  className="border w-full p-2 mb-2"
                />

                <input
                  name="phone"
                  placeholder="Phone"
                  onChange={handleChange}
                  className="border w-full p-2 mb-2"
                />

                <textarea
                  name="address"
                  placeholder="Address"
                  onChange={handleChange}
                  className="border w-full p-2 mb-4"
                />

                <button
                  onClick={handleOrder}
                  className="w-full bg-green-500 text-white py-2 rounded"
                >
                  Confirm Order
                </button>

                <button
                  onClick={() => setShowDelivery(false)}
                  className="w-full mt-2 text-gray-500"
                >
                  Cancel
                </button>

              </div>

            </div>
          )}

        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;