export const API_CONFIG = {
  BASE_URL: "/api/v2",
  TIMEOUT: 5000,
} as const;

export const getApiUrl = () => import.meta.env.VITE_API_URL || API_CONFIG.BASE_URL;

export function resourceUrl(filePath?: string | null): string {
  if (!filePath) return "";
  return `${getApiUrl()}/resources${filePath}`;
}

function socketOrigin(): string {
  const api = getApiUrl();
  if (api.startsWith("http://") || api.startsWith("https://")) {
    const url = new URL(api);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return url.origin;
  }
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${proto}//${window.location.host}`;
}

export function chatSocketUrl(userId: number, chatId: number, authToken: string): string {
  return `${socketOrigin()}/ws/chats/${userId}/${chatId}/${authToken}`;
}

export function feedSocketUrl(): string {
  return `${socketOrigin()}/ws/feed`;
}
