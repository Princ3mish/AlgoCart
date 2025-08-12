import React, { useState } from "react";

/*
  Optimize component:
  - Accepts cartItems (user's cart) and allProducts (fallback if cart empty)
  - Runs knapsack (weight-based DP with discretized weights) limited by budget
  - Grants XP via onGrantXP callback
  - Tailwind-first UI with responsive layout
*/

const Optimize = ({ cartItems = [], allProducts = [], onGrantXP }) => {
  const [budget, setBudget] = useState(300);
  const [weightLimit, setWeightLimit] = useState(5);
  const [optimized, setOptimized] = useState([]);
  const [running, setRunning] = useState(false);

  const itemsSource = cartItems.length > 0 ? cartItems : allProducts;

  const handleOptimize = () => {
    setRunning(true);
    // KP by weight (0/1 knapsack). We'll discretize weight to tenths to keep DP small.
    const result = knapsackByWeight(itemsSource, Math.round(weightLimit * 10), budget);
    setOptimized(result);
    // Grant XP: 10 XP per selected item (tunable)
    const xpAward = result.length * 10;
    if (xpAward > 0 && typeof onGrantXP === "function") {
      onGrantXP(xpAward);
    }
    setTimeout(() => setRunning(false), 300);
  };

  // items: array with {price, weight}
  function knapsackByWeight(items, maxWeightTenth, budget) {
    const n = items.length;
    const W = Math.max(0, maxWeightTenth);
    // dp values store value (sum price)
    // To reduce memory, we can use 2D dp: (n+1) x (W+1)
    const dp = Array(n + 1).fill(null).map(() => Array(W + 1).fill(0));

    for (let i = 1; i <= n; i++) {
      const item = items[i - 1];
      const wt = Math.round(item.weight * 10); // discretize
      const val = item.price;
      for (let w = 0; w <= W; w++) {
        if (wt <= w) {
          dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - wt] + val);
        } else {
          dp[i][w] = dp[i - 1][w];
        }
      }
    }

    // backtrack
    let w = W;
    const picked = [];
    for (let i = n; i > 0; i--) {
      if (dp[i][w] !== dp[i - 1][w]) {
        picked.push(items[i - 1]);
        w -= Math.round(items[i - 1].weight * 10);
      }
    }

    // Filter picked by budget constraint (keep highest value items until budget)
    let currentCost = 0;
    const filtered = picked.reverse().filter(it => {
      if (currentCost + it.price <= budget) {
        currentCost += it.price;
        return true;
      }
      return false;
    });

    return filtered;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">⚙️ Optimize Cart</h3>

      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="number"
          className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-emerald-300"
          value={budget}
          min={1}
          onChange={(e) => setBudget(Number(e.target.value))}
          placeholder="Budget ($)"
        />
        <input
          type="number"
          className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-emerald-300"
          value={weightLimit}
          min={0.1}
          step={0.1}
          onChange={(e) => setWeightLimit(Number(e.target.value))}
          placeholder="Weight limit (kg)"
        />
        <button
          onClick={handleOptimize}
          className={`px-4 py-2 rounded-md text-white font-medium bg-emerald-500 hover:bg-emerald-600 transition ${running ? "opacity-80" : ""}`}
          disabled={running}
        >
          {running ? "Optimizing..." : "Optimize 🚀"}
        </button>
      </div>

      <div className="mt-4">
        {optimized.length === 0 ? (
          <div className="text-sm text-slate-500">No optimized result yet — run the optimizer.</div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-green-700 font-semibold">🧠 Best picks</div>
                <div className="text-xs text-green-600">Value optimized under your constraints</div>
              </div>
              <div className="text-sm font-semibold text-green-700">{optimized.reduce((s, i) => s + i.price, 0)}$</div>
            </div>

            <ul className="list-disc list-inside text-sm text-slate-700">
              {optimized.map(it => (
                <li key={it.id} className="py-1">
                  <span className="mr-2">✅</span>
                  <span className="font-medium">{it.name}</span>
                  <span className="text-xs text-slate-500 ml-2">(${it.price}, {it.weight}kg)</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 text-xs text-green-700">
              🎉 Reward: <span className="font-bold">{optimized.length * 10}</span> XP awarded.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Optimize;
