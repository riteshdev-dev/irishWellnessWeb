export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000").replace(/\/$/, "");
export const CERTIFICATION_PORTAL_URL = (import.meta.env.VITE_CERTIFICATION_PORTAL_URL ?? "http://localhost:5173").replace(/\/$/, "");

export function certificationUrl(path = "/") {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${CERTIFICATION_PORTAL_URL}${suffix}`;
}

export function mediaUrl(path?: string | null) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
