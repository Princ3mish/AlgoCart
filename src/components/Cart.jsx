import React from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-indigo-300">
      <h2 className="text-xl font-bold text-indigo-700 mb-4">🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-gray-500">No items added yet!</p>
      ) : (
        <ul className="space-y-3 text-sm">
          {cartItems.map((item, index) => (
            <li
              key={`${item.id}-${index}`}
              className="flex justify-between items-center bg-indigo-50 p-2 rounded"
            >
              <div>
                <span className="font-medium">{item.name}</span>{" "}
                <span className="text-gray-500 text-xs">({item.weight}kg)</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-blue-600 font-bold">${item.price}</span>
                <button
                  onClick={() => removeFromCart(index)}
                  className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
