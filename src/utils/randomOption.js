// src/utils/randomOption.js
export function getRandomOption(options) {
  if (!Array.isArray(options) || options.length === 0) return null;
  return options[Math.floor(Math.random() * options.length)];
}
