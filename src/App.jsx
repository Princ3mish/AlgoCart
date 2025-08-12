import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Challenge from "./pages/Challenge";

const App = () => {
  const [challenges, setChallenges] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/challenges`);
        const data = await response.json();
        setChallenges(data);
      } catch (err) {
        setError(err);
      }
    };

    const fetchProducts = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err);
      }
    };

    Promise.all([fetchChallenges(), fetchProducts()])
      .then(() => setIsLoading(false))
      .catch(err => setError(err));
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <h1 className="text-xl font-bold text-green-600">AlgoCart</h1>
            <div className="flex gap-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                🛍️ Dashboard
              </Link>
              <Link
                to="/challenge"
                className="text-gray-700 hover:text-purple-600 font-medium"
              >
                🎯 Challenge Mode
              </Link>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/challenge" element={<Challenge challenges={challenges} products={products} />} />
        </Routes>
      </div>
  );
};

export default App;
