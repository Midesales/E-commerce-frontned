export type UserRole = "customer" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

const AUTH_USER_STORAGE_KEY = "shopease.authUser";

export function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    (user.role === "customer" || user.role === "admin")
  );
}

export function getAuthenticatedUser(): AuthUser | null {
  const storedUser = sessionStorage.getItem(AUTH_USER_STORAGE_KEY);
  if (!storedUser) {
    return null;
  }

  try {
    const user: unknown = JSON.parse(storedUser);
    if (isAuthUser(user)) {
      return user;
    }
  } catch {
    // Invalid browser state is treated as a signed-out session.
  }

  sessionStorage.removeItem(AUTH_USER_STORAGE_KEY);
  return null;
}

export function setAuthenticatedUser(user: AuthUser): void {
  sessionStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
}

export function clearAuthenticatedUser(): void {
  sessionStorage.removeItem(AUTH_USER_STORAGE_KEY);
}
