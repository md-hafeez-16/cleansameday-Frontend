/** "2026-11-20" -> "Fri, 20 Nov 2026" (parsed as a local date, so no timezone shift) */
export const formatBookingDate = (value) => {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
};

/** "14:30" -> "2:30 PM" */
export const formatBookingTime = (value) => {
  if (!value) return "";
  const [h, min] = value.split(":").map(Number);
  if (Number.isNaN(h)) return value;
  return `${h % 12 || 12}:${String(min || 0).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
