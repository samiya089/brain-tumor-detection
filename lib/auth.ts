const TOKEN_KEY = 'neurascan_auth_token';

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  const token = getAuthToken();
  return !!token;
}

export function generateMockToken(email: string): string {
  // Mock JWT-like token (base64 encoded payload for demo)
  const payload = { email, exp: Date.now() + 24*60*60*1000 }; // 24h
  return btoa(JSON.stringify(payload));
}

export function validateToken(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token));
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}
