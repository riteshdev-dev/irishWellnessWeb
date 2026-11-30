import { API_BASE_URL } from "../config/env.ts";

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

interface Envelope<T> {
  success: boolean;
  message: string;
  data?: T;
  details?: { fields?: Record<string, string> };
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(0, "Unable to reach the server. Check that the API is running.");
  }

  let payload: Envelope<T>;
  try {
    payload = (await response.json()) as Envelope<T>;
  } catch {
    throw new ApiError(response.status, "The server returned an unexpected response.");
  }

  if (!response.ok || !payload.success) {
    const error = new ApiError(response.status, payload.message || "Request failed.");
    (error as ApiError & { fields?: Record<string, string> }).fields = payload.details?.fields;
    throw error;
  }

  return payload.data as T;
}

export const websiteApi = {
  home: () => request<Record<string, unknown>>("/api/website/home"),
  about: () => request<Record<string, unknown>>("/api/website/about"),
  settings: () => request<Record<string, unknown>>("/api/website/settings"),
  services: () => request<{ items: Array<Record<string, unknown>> }>("/api/website/services"),
  service: (slug: string) => request<Record<string, unknown>>(`/api/website/services/${encodeURIComponent(slug)}`),
  programs: () => request<{ items: Array<Record<string, unknown>> }>("/api/website/training-programs"),
  program: (slug: string) => request<Record<string, unknown>>(`/api/website/training-programs/${encodeURIComponent(slug)}`),
  events: (kind?: string) =>
    request<{ items: Array<Record<string, unknown>> }>(`/api/website/events${kind ? `?kind=${encodeURIComponent(kind)}` : ""}`),
  event: (slug: string) => request<Record<string, unknown>>(`/api/website/events/${encodeURIComponent(slug)}`),
  blogs: (params: Record<string, string> = {}) => {
    const search = new URLSearchParams(params);
    const q = search.toString();
    return request<{ items: Array<Record<string, unknown>>; total: number }>(`/api/website/blogs${q ? `?${q}` : ""}`);
  },
  blog: (slug: string) => request<Record<string, unknown>>(`/api/website/blogs/${encodeURIComponent(slug)}`),
  gallery: () => request<{ items: Array<Record<string, unknown>> }>("/api/website/gallery"),
  testimonials: () => request<{ items: Array<Record<string, unknown>> }>("/api/website/testimonials"),
  faqs: () => request<{ items: Array<Record<string, unknown>> }>("/api/website/faqs"),
  legal: (slug: string) => request<Record<string, unknown>>(`/api/website/legal/${encodeURIComponent(slug)}`),
  contact: (body: unknown) =>
    request<Record<string, unknown>>("/api/website/contact-enquiries", { method: "POST", body: JSON.stringify(body) }),
  register: (id: string, body: unknown) =>
    request<Record<string, unknown>>(`/api/website/events/${encodeURIComponent(id)}/register`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
