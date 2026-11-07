import { UPLOADS_BASE_URL } from "./constants";

export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDateTime(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  const d = formatDate(dateString);
  const t = formatTime(dateString);
  return `${d} • ${t}`;
}

export function formatCurrency(amount) {
  const num = Number(amount);
  if (isNaN(num) || num === 0) return "Free";
  return `$${num.toFixed(2)}`;
}

export function resolveImageUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  if (url.startsWith("/assets/") || url.startsWith("assets/")) {
    return url.startsWith("/") ? url : `/${url}`;
  }
  if (url.startsWith("/uploads/") || url.startsWith("uploads/")) {
    const cleanPath = url.startsWith("/") ? url : `/${url}`;
    return `${UPLOADS_BASE_URL}${cleanPath}`;
  }
  if (url.startsWith("/")) {
    return `${UPLOADS_BASE_URL}${url}`;
  }
  return `/${url}`;
}

export function getInitials(name) {
  if (!name) return "EV";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

