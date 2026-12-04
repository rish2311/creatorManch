import { notFound } from "next/navigation";

import { scaffoldsEnabled } from "@/lib/features";

/** Blocks unfinished Sprint 2–4 routes for real pilot users. */
export function assertScaffoldsEnabled() {
  if (!scaffoldsEnabled()) {
    notFound();
  }
}
