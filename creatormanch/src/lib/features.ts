/**
 * Unfinished Sprint 2–4 scaffolds stay in the repo but are hidden from
 * real pilot users unless explicitly enabled for local design work.
 */
export function scaffoldsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_SCAFFOLDS_ENABLED === "true";
}
