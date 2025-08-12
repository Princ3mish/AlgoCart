import React, { useState, useEffect } from "react";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import Optimize from "../components/Optimize";
import Challenge from "../pages/Challenge";
import ProgressBar from "../components/ProgressBar";

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 150, weight: 0.5, category: "Electronics", description: "High-quality wireless headphones with noise cancellation", image: "🎧" },
  { id: 2, name: "Gaming Mouse", price: 80, weight: 0.3, category: "Electronics", description: "Professional gaming mouse with RGB lighting", image: "🖱️" },
  { id: 3, name: "Mechanical Keyboard", price: 120, weight: 1.2, category: "Electronics", description: "Cherry MX mechanical keyboard for programming", image: "⌨️" },
  { id: 4, name: "Laptop Stand", price: 45, weight: 0.8, category: "Accessories", description: "Adjustable aluminum laptop stand", image: "💻" },
  { id: 5, name: "USB-C Hub", price: 35, weight: 0.2, category: "Electronics", description: "Multi-port USB-C hub with HDMI output", image: "🔌" },
  { id: 6, name: "Bluetooth Speaker", price: 75, weight: 0.6, category: "Electronics", description: "Portable waterproof bluetooth speaker", image: "🔊" },
  { id: 7, name: "Phone Case", price: 25, weight: 0.1, category: "Accessories", description: "Protective phone case with card holder", image: "📱" },
  { id: 8, name: "Power Bank", price: 60, weight: 0.4, category: "Electronics", description: "20000mAh portable power bank", image: "🔋" },
  { id: 9, name: "Desk Lamp", price: 40, weight: 1.0, category: "Accessories", description: "LED desk lamp with adjustable brightness", image: "💡" },
  { id: 10, name: "Cable Organizer", price: 15, weight: 0.2, category: "Accessories", description: "Magnetic cable management system", image: "🔗" }
];

const CHALLENGES = [
  { id: 1, title: "Budget Shopping Spree", description: "You have $200 to spend. Maximize value.", constraints: { budget: 200 }, items: [1, 2, 3, 4, 5] },
  { id: 2, title: "Weight Watcher", description: "Backpack max 2.5kg. Maximize value.", constraints: { maxWeight: 2.5 }, items: [2, 4, 5, 6, 7, 8] },
  { id: 3, title: "Electronics Master", description: "Best electronics under $300.", constraints: { budget: 300 }, items: [1, 2, 3, 5, 6, 8] },
];

const NEXT_LEVEL_XP = (level) => level * 150;

const Dashboard = () => {
  const [products] = useState(PRODUCTS);
  const [challenges] = useState(CHALLENGES);
  const [cart, setCart] = useState([]);
  const [userXP, setUserXP] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [recentAward, setRecentAward] = useState(null);

  useEffect(() => {
    let xp = userXP;
    let lvl = userLevel;
    const increments = [];
    while (xp >= NEXT_LEVEL_XP(lvl)) {
      xp -= NEXT_LEVEL_XP(lvl);
      lvl += 1;
      increments.push(lvl);
    }
    if (increments.length) {
      setUserLevel(lvl);
      setUserXP(xp);
      setRecentAward({ type: "levelup", levelsGained: increments.length });
      setTimeout(() => setRecentAward(null), 2500);
    }
  }, [userXP]); // eslint-disable-line

  const addToCart = (product) => {
    if (!cart.find((p) => p.id === product.id)) {
      setCart((prev) => [...prev, product]);
    }
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const grantXP = (amount) => {
    setUserXP((prev) => prev + amount);
    setRecentAward({ type: "xp", amount });
    setTimeout(() => setRecentAward(null), 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-6 md:p-10">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">🛒 AlgoCart</h1>
          <p className="text-sm text-slate-500">
            Master DSA by optimizing shopping carts — earn XP & level up.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ProgressBar
            xp={userXP}
            level={userLevel}
            nextLevelXP={NEXT_LEVEL_XP(userLevel)}
          />
          <div className="text-right">
            <div className="text-sm text-slate-600">
              Lv. <span className="font-semibold">{userLevel}</span>
            </div>
            <div className="text-xs text-slate-500">{userXP} XP</div>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-xl font-semibold mb-3">🛍️ Browse Products</h2>
            <ProductList products={products} addToCart={addToCart} />
          </div>

          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-xl font-semibold mb-3">🎯 Challenge Mode</h2>
            <Challenge
              challenges={challenges}
              products={products}
              onComplete={grantXP}
            />
          </div>
        </section>

        {/* Right column */}
        <aside className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">🧾 Your Cart</h2>
            <Cart cartItems={cart} removeFromCart={removeFromCart} />
          </div>

          <div className="bg-white rounded-xl shadow-md p-4">
            <Optimize cartItems={cart} onGrantXP={grantXP} />
          </div>
        </aside>
      </main>

      {/* Toast */}
      {recentAward && (
        <div className="fixed right-6 bottom-6 z-50">
          <div className="animate-slide-up px-4 py-3 rounded-lg shadow-lg bg-emerald-600 text-white">
            {recentAward.type === "levelup" ? (
              <div className="flex items-center gap-3">
                <div className="text-2xl">✨</div>
                <div>
                  <div className="text-sm font-semibold">Level Up!</div>
                  <div className="text-xs">
                    +{recentAward.levelsGained} level(s)
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="text-2xl">⚡</div>
                <div>
                  <div className="text-sm font-semibold">XP Earned</div>
                  <div className="text-xs">+{recentAward.amount} XP</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
