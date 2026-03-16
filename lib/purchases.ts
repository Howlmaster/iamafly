const STORAGE_KEY_PREFIX = "iamafly_purchases_";

export function getPurchasedBooks(walletAddress: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const key = `${STORAGE_KEY_PREFIX}${walletAddress.toLowerCase()}`;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function recordPurchase(walletAddress: string, bookId: string): void {
  if (typeof window === "undefined") return;
  const key = `${STORAGE_KEY_PREFIX}${walletAddress.toLowerCase()}`;
  const existing = getPurchasedBooks(walletAddress);
  if (!existing.includes(bookId)) {
    localStorage.setItem(key, JSON.stringify([...existing, bookId]));
  }
}

export function hasPurchased(walletAddress: string, bookId: string): boolean {
  return getPurchasedBooks(walletAddress).includes(bookId);
}
