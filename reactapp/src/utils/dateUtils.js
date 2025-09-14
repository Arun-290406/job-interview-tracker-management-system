export function formatShort(dateInput) {
  const d = new Date(dateInput);
  if (isNaN(d)) return "";
  return d.toLocaleDateString() + " " + d.toLocaleTimeString();
}
