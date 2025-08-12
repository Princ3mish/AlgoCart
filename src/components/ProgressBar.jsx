import React, { useEffect, useState } from "react";

/*
  ProgressBar component:
  - shows xp progress toward next level
  - subtle animation when xp increases
  - shows badge on level up (handled by parent)
*/

const ProgressBar = ({ xp = 0, level = 1, nextLevelXP = 150 }) => {
  const [animXP, setAnimXP] = useState(xp);

  useEffect(() => {
    // Smooth animate to new xp
    const start = animXP;
    const end = xp;
    const duration = 600;
    const startTime = performance.now();

    let rafId;
    const step = (time) => {
      const t = Math.min(1, (time - startTime) / duration);
      const eased = easeOutCubic(t);
      setAnimXP(Math.round(start + (end - start) * eased));
      if (t < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [xp]); // eslint-disable-line

  const pct = Math.min(100, Math.round((animXP / nextLevelXP) * 100));

  return (
    <div className="w-40">
      <div className="text-xs text-slate-500 mb-1">XP to next level</div>
      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all"
          style={{ width: `${pct}%`, minWidth: "6px" }}
        />
      </div>
      <div className="text-xs text-right mt-1 text-slate-600">{animXP}/{nextLevelXP} XP</div>
    </div>
  );
};

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default ProgressBar;
