export const AVATAR_COLORS = [
  "#1C2333",
  "#8F6B3B",
  "#3F6B4E",
  "#5B6472",
  "#A9433C",
];

export function getInitials(fname = "", lname = "") {
  const a = fname.trim().charAt(0).toUpperCase();
  const b = lname.trim().charAt(0).toUpperCase();
  return a + b || "?";
}

export function colorFromString(str = "") {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function makeEmployeeId(index) {
  return `EMP-${String(index + 1).padStart(4, "0")}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export const DEPARTMENTS = [
  "Engineering",
  "Design",
  "Finance",
  "Human Resources",
  "Operations",
  "Sales",
  "Marketing",
];
