const TOKEN_KEY = "operations_access_token";

export const operationsTokenStore = {
  get(): string | null {
    if (typeof window === "undefined") return null;

    return localStorage.getItem(TOKEN_KEY);
  },

  set(token: string) {
    if (typeof window === "undefined") return;

    localStorage.setItem(TOKEN_KEY, token);
  },

  clear() {
    if (typeof window === "undefined") return;

    localStorage.removeItem(TOKEN_KEY);
  },
};