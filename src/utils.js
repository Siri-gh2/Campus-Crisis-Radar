// utils.js

/**
 * Safely converts Firestore timestamp to JS Date
 */
export function toDate(timestamp) {
  if (!timestamp) return null;

  try {
    return timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  } catch {
    return null;
  }
}

/**
 * Returns relative time like:
 * 5s ago
 * 10m ago
 * 3h ago
 * 2d ago
 */
export function formatRelativeTime(timestamp) {
  const date = toDate(timestamp);
  if (!date) return "";

  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  if (diffInSeconds < 3600)
    return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)}h ago`;

  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}

/**
 * Formats full readable date
 * Example: Feb 19, 2026 - 4:12 PM
 */
export function formatFullDate(timestamp) {
  const date = toDate(timestamp);
  if (!date) return "";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/**
 * Calculates resolution time in minutes
 */
export function calculateResolutionTime(reportedAt, resolvedAt) {
  const start = toDate(reportedAt);
  const end = toDate(resolvedAt);

  if (!start || !end) return null;

  const diffInMinutes = Math.floor((end - start) / (1000 * 60));

  if (diffInMinutes < 60) return `${diffInMinutes} min`;

  const hours = Math.floor(diffInMinutes / 60);
  const minutes = diffInMinutes % 60;

  return `${hours}h ${minutes}m`;
}
