# CreatorManch — base setup

## Stack

- Next.js `16.5.0` (App Router)
- React `19.3.1`
- TypeScript
- Tailwind CSS `4.3.3` (via `@tailwindcss/turbopack`)
- ESLint (`eslint-config-next`)

App lives in `creatormanch/`.

## Run locally

```bash
cd creatormanch
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- `create-next-app` already initialized git inside `creatormanch/` — that nested `.git` should be removed so the parent `CreatorManch` repo is the only source of truth.
- `shadcn init` was attempted but did **not** land in `creatormanch/` (name conflict / monorepo prompt created a separate `project` flow). Re-run shadcn against this app when ready:

```bash
cd creatormanch
npx shadcn@latest init
```
