// src/utils/progress.js

// Example: store progress in localStorage
export function getProgress() {
  const progress = localStorage.getItem("progress");
  return progress ? JSON.parse(progress) : { xp: 0, level: 1 };
}

export function saveProgress(progress) {
  localStorage.setItem("progress", JSON.stringify(progress));
}

// ✅ Add this function
export function getTotalXP() {
  return getProgress().xp || 0;
}
