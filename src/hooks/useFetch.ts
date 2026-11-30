import { useEffect, useState } from "react";
import { ApiError } from "../api/client.ts";

type CacheEntry<T> = { data: T; at: number };

const cache = new Map<string, CacheEntry<unknown>>();
const inflight = new Map<string, Promise<unknown>>();
const FRESH_MS = 45_000;

export function useFetch<T>(key: string, loader: () => Promise<T>) {
  const cached = cache.get(key) as CacheEntry<T> | undefined;
  const [data, setData] = useState<T | null>(cached?.data ?? null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    let cancelled = false;
    const existing = cache.get(key) as CacheEntry<T> | undefined;

    if (existing) {
      setData(existing.data);
      setError("");
      setLoading(false);
    } else {
      setLoading(true);
    }

    const fresh = Boolean(existing && Date.now() - existing.at < FRESH_MS);
    if (fresh) return;

    let request = inflight.get(key) as Promise<T> | undefined;
    if (!request) {
      request = loader()
        .then((result) => {
          cache.set(key, { data: result, at: Date.now() });
          return result;
        })
        .finally(() => {
          inflight.delete(key);
        });
      inflight.set(key, request);
    }

    request
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setError("");
        }
      })
      .catch((caught) => {
        if (cancelled || existing) return;
        setError(caught instanceof ApiError ? caught.message : "Content could not be loaded.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [key]);

  return { data, error, loading };
}
