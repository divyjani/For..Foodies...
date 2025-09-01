import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../Context/CartContext.js";

const DisplayCart = () => {
  const { cart, DeleteItems } = useContext(CartContext);
  const [cart1, setCart1] = useState(cart);

  useEffect(() => {
    setCart1(cart);
  }, [cart]);

  if (cart1.length === 0) {
    return (
      <div className="w-full h-[100vh] bg-gray-50 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold italic text-gray-600 mb-6">
          🛒 Your Cart is Empty
        </h1>
        <p className="text-gray-400 text-lg">Add some items to get started!</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[100vh] bg-gray-50 p-6">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-10">
        🛍️ Your Shopping Cart
      </h1>

      <div className="flex flex-col items-center space-y-6">
        {cart1.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row w-full md:w-[80%] lg:w-[60%] border border-gray-200 shadow-lg rounded-2xl p-4 bg-white hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <div className="w-full md:w-[120px] h-[120px] flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col md:flex-row md:items-center justify-between w-full md:ml-6 mt-4 md:mt-0">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-gray-600 mt-1">Price: ${item.price}</p>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
              </div>

              {/* Delete button */}
              <button
                onClick={() => DeleteItems(item.id)}
                className="mt-4 md:mt-0 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition duration-200 shadow-md"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DisplayCart;
