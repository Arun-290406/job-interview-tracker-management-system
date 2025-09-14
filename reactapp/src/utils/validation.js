export function isEmail(val = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

export function required(val) {
  return val !== undefined && val !== null && String(val).trim() !== "";
}
