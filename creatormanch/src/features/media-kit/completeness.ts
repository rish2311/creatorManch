export function computeCompleteness(input: {
  headline: string | null;
  bio: string | null;
  city: string | null;
  niches: string[];
  languages: string[];
  socialCount: number;
  packageCount: number;
}): { percent: number; missing: string[] } {
  const checks: Array<[string, boolean]> = [
    ["Headline", Boolean(input.headline?.trim())],
    ["Bio", Boolean(input.bio?.trim())],
    ["City", Boolean(input.city?.trim())],
    ["Niches", input.niches.length > 0],
    ["Languages", input.languages.length > 0],
    ["Social account", input.socialCount > 0],
    ["Package", input.packageCount > 0],
  ];
  const done = checks.filter(([, ok]) => ok).length;
  return {
    percent: Math.round((done / checks.length) * 100),
    missing: checks.filter(([, ok]) => !ok).map(([label]) => label),
  };
}
