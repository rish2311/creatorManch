export const STORAGE_BUCKETS = {
  avatars: "avatars",
  portfolio: "portfolio-thumbnails",
  verification: "verification-evidence",
} as const;

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const PORTFOLIO_THUMB_MAX_BYTES = 5 * 1024 * 1024;
export const SIGNED_URL_TTL_SECONDS = 60 * 10;

export const ALLOWED_IMAGE_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
