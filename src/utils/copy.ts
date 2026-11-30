const SAMPLE_PATTERN = /sample content|sample:|replace with approved|for development|placeholder/i;

export function publicCopy(value: unknown, fallback = ""): string {
  const text = value == null ? "" : String(value).trim();
  if (!text || SAMPLE_PATTERN.test(text)) {
    return fallback;
  }
  return text;
}

export function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  return value as Record<string, unknown>;
}

export function asList(value: unknown): Array<Record<string, unknown>> {
  return Array.isArray(value) ? value.filter((item) => item && typeof item === "object") as Array<Record<string, unknown>> : [];
}
