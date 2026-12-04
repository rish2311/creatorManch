const RESERVED = new Set(
  [
    "admin",
    "api",
    "auth",
    "brand",
    "brands",
    "campaigns",
    "creator",
    "creators",
    "dashboard",
    "deal-room",
    "deals",
    "forgot-password",
    "home",
    "login",
    "logout",
    "media-kit",
    "onboarding",
    "opportunities",
    "reset-password",
    "settings",
    "signup",
    "static",
    "support",
    "www",
  ].map((value) => value.toLowerCase()),
);

export function isReservedUsername(username: string): boolean {
  return RESERVED.has(username.trim().toLowerCase());
}

export function reservedUsernames(): string[] {
  return [...RESERVED].sort();
}
