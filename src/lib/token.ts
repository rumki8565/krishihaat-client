import { ApiError, apiFetch, type ApiOptions } from "@/lib/api";

interface TokenResponse {
  token: string;
  expiresAt: number;
}

const REFRESH_MARGIN_MS = 60_000;

let cached: TokenResponse | null = null;
let inflight: Promise<string | null> | null = null;

// call this after login and after logout, so a different user never reuses an old token
export function clearCachedToken(): void {
  cached = null;
}

export function getApiToken(): Promise<string | null> {
  if (cached && cached.expiresAt - Date.now() > REFRESH_MARGIN_MS) {
    return Promise.resolve(cached.token);
  }
  if (inflight) {
    return inflight;
  }

  inflight = (async (): Promise<string | null> => {
    try {
      const response: Response = await fetch("/api/token", {
        cache: "no-store",
      });
      if (!response.ok) {
        cached = null;
        return null;
      }
      const data = (await response.json()) as TokenResponse;
      cached = data;
      return data.token;
    } catch {
      return null;
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}

export async function apiFetchAuth<T>(
  path: string,
  options: Omit<ApiOptions, "token"> = {},
): Promise<T> {
  const token: string | null = await getApiToken();
  if (!token) {
    throw new ApiError(401, "Please log in to continue");
  }
  return apiFetch<T>(path, { ...options, token });
}
