import React, { useState } from "react";

const Challenge = ({ challenges, products, onComplete }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [result, setResult] = useState(null);

  const handleToggle = (item) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = () => {
    if (!selected) return;

    // Build item list from product IDs
    const challengeItems = selected.items.map((id) =>
      products.find((p) => p.id === id)
    );

    const optimal = knapsack(
      challengeItems,
      selected.constraints?.budget || Infinity,
      selected.constraints?.maxWeight || Infinity
    );

    const selectedValue = selectedItems.reduce((sum, i) => sum + i.price, 0);
    const optimalValue = optimal.reduce((sum, i) => sum + i.price, 0);
    const matched = selectedItems.filter((item) =>
      optimal.some((o) => o.id === item.id)
    );

    // XP gain: correct items * challenge reward factor
    const gainedXP = matched.length * 20;
    if (onComplete) onComplete(gainedXP);

    setResult({
      selectedValue,
      optimalValue,
      matched,
      totalCorrect: optimal.length,
      userCorrect: matched.length,
      gainedXP,
    });
  };

  // Knapsack algorithm
  const knapsack = (items, maxPrice, maxWeight) => {
    const n = items.length;
    const dp = Array(n + 1)
      .fill(0)
      .map(() =>
        Array(Math.floor(maxPrice) + 1)
          .fill(0)
          .map(() => Array(Math.floor(maxWeight) + 1).fill(0))
      );

    for (let i = 1; i <= n; i++) {
      const { price, weight } = items[i - 1];
      for (let p = 0; p <= maxPrice; p++) {
        for (let w = 0; w <= maxWeight; w++) {
          if (price <= p && weight <= w) {
            dp[i][p][w] = Math.max(
              dp[i - 1][p][w],
              dp[i - 1][p - price][w - weight] + price
            );
          } else {
            dp[i][p][w] = dp[i - 1][p][w];
          }
        }
      }
    }

    const result = [];
    let p = Math.floor(maxPrice);
    let w = Math.floor(maxWeight);
    for (let i = n; i > 0; i--) {
      if (dp[i][p][w] !== dp[i - 1][p][w]) {
        const item = items[i - 1];
        result.push(item);
        p -= item.price;
        w -= item.weight;
      }
    }

    return result.reverse();
  };

  return (
    <div>
      {error ? (
        <div className="p-4 text-red-600">
          Error loading challenges: {error.message}
        </div>
      ) : isLoading ? (
        <div className="p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
        </div>
      ) : !selected ? (
        <div className="grid gap-4">
          {challenges && challenges.length > 0 ? (
            challenges.map((ch) => (
              <div key={ch.id} className="border p-4 rounded shadow bg-white">
                <h3 className="font-semibold text-lg">{ch.title}</h3>
                <p className="text-sm text-gray-600">{ch.description}</p>
                <button
                  className="mt-3 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                  onClick={async () => {
                    try {
                      setIsLoading(true);
                      setError(null);
                      setSelected(ch);
                      setSelectedItems([]);
                      setResult(null);
                    } catch (err) {
                      setError(err);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  Start Challenge 🚀
                </button>
              </div>
            ))
          ) : (
            <div></div>
          )}
        </div>
      ) : (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">{selected.title}</h2>
          <p className="mb-4">{selected.description}</p>
          {selected.constraints?.budget && (
            <p className="mb-2 font-semibold">
              Budget: ${selected.constraints.budget}
            </p>
          )}
          {selected.constraints?.maxWeight && (
            <p className="mb-2 font-semibold">
              Weight Limit: {selected.constraints.maxWeight}kg
            </p>
          )}

          <form className="grid gap-2 mb-4">
            {selected.items.map((id) => {
              const item = products.find((p) => p.id === id);
              return (
                <label key={id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item)}
                    onChange={() => handleToggle(item)}
                  />
                  {item.image} {item.name} - ${item.price}, {item.weight}kg
                </label>
              );
            })}
          </form>

          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Submit ✅
          </button>

          {result && (
            <div className="mt-6 bg-gray-100 p-4 rounded">
              <h3 className="font-semibold mb-2">🔍 Results:</h3>
              <p>
                Your Score: ${result.selectedValue} / Optimal: $
                {result.optimalValue}
              </p>
              <p>
                You matched {result.userCorrect} out of{" "}
                {result.totalCorrect} optimal items.
              </p>
              <p className="text-green-700 font-semibold">
                🎉 You earned {result.gainedXP} XP!
              </p>
              <ul className="list-disc list-inside mt-2">
                {result.matched.map((item) => (
                  <li key={item.id}>
                    ✅ {item.name} - ${item.price}, {item.weight}kg
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Challenge;
