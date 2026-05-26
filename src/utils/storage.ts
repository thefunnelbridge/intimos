const prefix = "intimos-demo";

export function loadValue<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`${prefix}:${key}`);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveValue<T>(key: string, value: T) {
  localStorage.setItem(`${prefix}:${key}`, JSON.stringify(value));
}

export function clearDemoStorage() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(`${prefix}:`))
    .forEach((key) => localStorage.removeItem(key));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
