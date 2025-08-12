import React from "react";
import products from "../data/products";

const ProductList = ({ addToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-4 rounded-xl shadow-md border hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 m-2 px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full uppercase font-bold">
            +{product.price} XP
          </div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-contain mb-4"
          />
          <h3 className="text-lg font-bold">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.description}</p>
          <p className="mt-2 text-blue-600 font-semibold">${product.price}</p>
          <p className="text-xs text-gray-400 mb-2">Weight: {product.weight}kg</p>
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium py-2 mt-2 rounded-lg"
          >
            Add to Cart 🛒
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
