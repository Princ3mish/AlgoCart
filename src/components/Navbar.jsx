import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navLinkStyle = (path) =>
    `px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
      location.pathname === path
        ? "bg-purple-600 text-white shadow"
        : "text-purple-700 hover:bg-purple-100"
    }`;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-700 tracking-wide">
          🧠 AlgoCart
        </h1>
        <div className="flex gap-3">
          <Link to="/dashboard" className={navLinkStyle("/dashboard")}>
            🛍️ Shop
          </Link>
          <Link to="/challenges" className={navLinkStyle("/challenges")}>
            🎯 Challenges
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
