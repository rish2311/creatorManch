import "server-only";

import {
  ALLOWED_IMAGE_MIME,
  AVATAR_MAX_BYTES,
  PORTFOLIO_THUMB_MAX_BYTES,
  SIGNED_URL_TTL_SECONDS,
  STORAGE_BUCKETS,
} from "@/lib/storage/config";
import { createServiceClient } from "@/lib/supabase/admin";

export type StoredObject = {
  bucket: string;
  key: string;
};

function assertImage(file: File, maxBytes: number) {
  if (!ALLOWED_IMAGE_MIME.has(file.type)) {
    throw new Error("Only JPEG, PNG, or WebP images are allowed");
  }
  if (file.size <= 0 || file.size > maxBytes) {
    throw new Error(`File must be between 1 byte and ${maxBytes} bytes`);
  }
}

export async function uploadPrivateImage(input: {
  userId: string;
  file: File;
  kind: "avatar" | "portfolio";
}): Promise<StoredObject> {
  const bucket =
    input.kind === "avatar"
      ? STORAGE_BUCKETS.avatars
      : STORAGE_BUCKETS.portfolio;
  const max =
    input.kind === "avatar" ? AVATAR_MAX_BYTES : PORTFOLIO_THUMB_MAX_BYTES;
  assertImage(input.file, max);

  const ext = input.file.type.split("/")[1] ?? "bin";
  const key = `${input.userId}/${crypto.randomUUID()}.${ext}`;
  const admin = createServiceClient();
  const bytes = new Uint8Array(await input.file.arrayBuffer());

  const { error } = await admin.storage.from(bucket).upload(key, bytes, {
    contentType: input.file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { bucket, key };
}

export async function createSignedObjectUrl(
  object: StoredObject,
  opts?: { ttlSeconds?: number },
): Promise<string | null> {
  if (!object.bucket || !object.key) {
    return null;
  }

  const admin = createServiceClient();
  const { data, error } = await admin.storage
    .from(object.bucket)
    .createSignedUrl(object.key, opts?.ttlSeconds ?? SIGNED_URL_TTL_SECONDS);

  if (error) {
    return null;
  }

  return data.signedUrl;
}

export async function removePrivateObject(object: StoredObject) {
  if (!object.bucket || !object.key) {
    return;
  }
  const admin = createServiceClient();
  await admin.storage.from(object.bucket).remove([object.key]);
}

/** Best-effort orphan cleanup for abandoned uploads (no DB row). */
export async function cleanupAbandonedUploads(input: {
  bucket: string;
  prefix: string;
  referencedKeys: Set<string>;
  olderThanMs?: number;
}) {
  const admin = createServiceClient();
  const { data, error } = await admin.storage.from(input.bucket).list(input.prefix, {
    limit: 100,
  });
  if (error || !data) {
    return { removed: 0 };
  }

  const cutoff = Date.now() - (input.olderThanMs ?? 24 * 60 * 60 * 1000);
  const stale = data.filter((item) => {
    const key = `${input.prefix}/${item.name}`.replace(/\/+/g, "/");
    if (input.referencedKeys.has(key) || input.referencedKeys.has(item.name)) {
      return false;
    }
    const updated = item.updated_at ? Date.parse(item.updated_at) : 0;
    return updated > 0 && updated < cutoff;
  });

  if (stale.length === 0) {
    return { removed: 0 };
  }

  const paths = stale.map((item) => `${input.prefix}/${item.name}`);
  await admin.storage.from(input.bucket).remove(paths);
  return { removed: paths.length };
}
