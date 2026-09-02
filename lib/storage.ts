export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(key, JSON.stringify(value));
}

export function getFromStorage<T>(
  key: string,
  defaultValue: T
): T {
  if (typeof window === "undefined") {
    return defaultValue;
  }

  const item = localStorage.getItem(key);

  if (!item) {
    return defaultValue;
  }

  try {
    return JSON.parse(item) as T;
  } catch {
    return defaultValue;
  }
}

export function removeFromStorage(key: string): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(key);
}

export function clearStorage(): void {
  if (typeof window === "undefined") return;

  localStorage.clear();
}