const backendUrl = import.meta.env.BACKEND_URL.replace(/\/+$/, "");

export function authApiUrl(endpoint: "login" | "register" | "logout"): string {
  return `${backendUrl}/auth/${endpoint}`;
}
