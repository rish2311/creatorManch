Analzye this buidl logs and tell me summary why this is failign nwo:
"14:03:49.365 Running build in Washington, D.C., USA (East) – iad1
14:03:49.365 Build machine configuration: 2 cores, 8 GB
14:03:49.494 Cloning github.com/rish2311/creatorManch (Branch: main, Commit: 7b675bd)
14:03:49.496 Previous build caches not available.
14:03:49.926 Cloning completed: 432.000ms
14:03:51.099 Running "vercel build"
14:03:51.110 Vercel CLI 68.5.0
14:03:51.502 Installing dependencies...
14:03:52.218 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
14:03:52.770 npm warn ERESOLVE overriding peer dependency
14:03:52.773 npm warn While resolving: eslint-plugin-import@2.32.0
14:03:52.773 npm warn Found: eslint@10.16.0
14:03:52.773 npm warn node_modules/eslint
14:03:52.773 npm warn   dev eslint@"^10" from the root project
14:03:52.774 npm warn   10 more (@eslint-community/eslint-utils, ...)
14:03:52.774 npm warn
14:03:52.774 npm warn Could not resolve dependency:
14:03:52.774 npm warn peer eslint@"^2 || ^3 || ^4 || ^5 || ^6 || ^7.2.0 || ^8 || ^9" from eslint-plugin-import@2.32.0
14:03:52.774 npm warn node_modules/eslint-config-next/node_modules/eslint-plugin-import
14:03:52.775 npm warn   eslint-plugin-import@"^2.32.0" from eslint-config-next@16.5.0
14:03:52.775 npm warn   node_modules/eslint-config-next
14:03:52.775 npm warn   1 more (eslint-import-resolver-typescript)
14:03:52.775 npm warn
14:03:52.776 npm warn Conflicting peer dependency: eslint@9.39.5
14:03:52.776 npm warn node_modules/eslint
14:03:52.776 npm warn   peer eslint@"^2 || ^3 || ^4 || ^5 || ^6 || ^7.2.0 || ^8 || ^9" from eslint-plugin-import@2.32.0
14:03:52.776 npm warn   node_modules/eslint-config-next/node_modules/eslint-plugin-import
14:03:52.776 npm warn     eslint-plugin-import@"^2.32.0" from eslint-config-next@16.5.0
14:03:52.776 npm warn     node_modules/eslint-config-next
14:03:52.776 npm warn     1 more (eslint-import-resolver-typescript)
14:03:52.822 npm warn ERESOLVE overriding peer dependency
14:03:52.822 npm warn While resolving: eslint-plugin-jsx-a11y@6.10.2
14:03:52.822 npm warn Found: eslint@10.16.0
14:03:52.822 npm warn node_modules/eslint
14:03:52.822 npm warn   dev eslint@"^10" from the root project
14:03:52.822 npm warn   10 more (@eslint-community/eslint-utils, ...)
14:03:52.822 npm warn
14:03:52.822 npm warn Could not resolve dependency:
14:03:52.822 npm warn peer eslint@"^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9" from eslint-plugin-jsx-a11y@6.10.2
14:03:52.822 npm warn node_modules/eslint-config-next/node_modules/eslint-plugin-jsx-a11y
14:03:52.823 npm warn   eslint-plugin-jsx-a11y@"^6.10.0" from eslint-config-next@16.5.0
14:03:52.823 npm warn   node_modules/eslint-config-next
14:03:52.823 npm warn
14:03:52.823 npm warn Conflicting peer dependency: eslint@9.39.5
14:03:52.823 npm warn node_modules/eslint
14:03:52.823 npm warn   peer eslint@"^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9" from eslint-plugin-jsx-a11y@6.10.2
14:03:52.823 npm warn   node_modules/eslint-config-next/node_modules/eslint-plugin-jsx-a11y
14:03:52.823 npm warn     eslint-plugin-jsx-a11y@"^6.10.0" from eslint-config-next@16.5.0
14:03:52.823 npm warn     node_modules/eslint-config-next
14:03:52.867 npm warn ERESOLVE overriding peer dependency
14:03:52.868 npm warn While resolving: eslint-plugin-react@7.37.5
14:03:52.868 npm warn Found: eslint@10.16.0
14:03:52.868 npm warn node_modules/eslint
14:03:52.868 npm warn   dev eslint@"^10" from the root project
14:03:52.869 npm warn   10 more (@eslint-community/eslint-utils, ...)
14:03:52.869 npm warn
14:03:52.869 npm warn Could not resolve dependency:
14:03:52.869 npm warn peer eslint@"^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9.7" from eslint-plugin-react@7.37.5
14:03:52.869 npm warn node_modules/eslint-config-next/node_modules/eslint-plugin-react
14:03:52.869 npm warn   eslint-plugin-react@"^7.37.0" from eslint-config-next@16.5.0
14:03:52.869 npm warn   node_modules/eslint-config-next
14:03:52.869 npm warn
14:03:52.869 npm warn Conflicting peer dependency: eslint@9.39.5
14:03:52.869 npm warn node_modules/eslint
14:03:52.870 npm warn   peer eslint@"^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9.7" from eslint-plugin-react@7.37.5
14:03:52.870 npm warn   node_modules/eslint-config-next/node_modules/eslint-plugin-react
14:03:52.870 npm warn     eslint-plugin-react@"^7.37.0" from eslint-config-next@16.5.0
14:03:52.870 npm warn     node_modules/eslint-config-next
14:03:57.027 npm warn deprecated @esbuild-kit/esm-loader@2.6.5: Merged into tsx: https://tsx.hirok.io
14:03:57.098 npm warn deprecated @esbuild-kit/core-utils@3.3.2: Merged into tsx: https://tsx.hirok.io
14:04:06.667 
14:04:06.667 added 655 packages in 15s
14:04:06.667 
14:04:06.667 208 packages are looking for funding
14:04:06.667   run `npm fund` for details
14:04:06.668 npm warn install-scripts 3 packages have install scripts not yet covered by allowScripts:
14:04:06.668 npm warn install-scripts   esbuild@0.18.20 (postinstall: node install.js)
14:04:06.668 npm warn install-scripts   esbuild@0.25.12 (postinstall: node install.js)
14:04:06.668 npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
14:04:06.668 npm warn install-scripts
14:04:06.668 npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
14:04:06.708 Detected Next.js version: 16.5.0
14:04:06.724 Running "npm run build"
14:04:06.833 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
14:04:06.857 
14:04:06.858 > creatormanch@0.1.0 build
14:04:06.858 > next build
14:04:06.858 
14:04:07.236 ▲ Next.js 16.5.0 (Turbopack)
14:04:07.335   Applying modifyConfig from Vercel
14:04:07.340 ✓ Running next.config.ts took 103ms
14:04:07.398 Attention: Next.js now collects completely anonymous telemetry regarding usage.
14:04:07.398 This information is used to shape Next.js' roadmap and prioritize features.
14:04:07.398 You can learn more, including how to opt-out if you'd not like to participate in this anonymous program, by visiting the following URL:
14:04:07.398 https://nextjs.org/telemetry
14:04:07.398 
14:04:07.441 - Cache Components enabled
14:04:07.442 - Partial Prefetching enabled
14:04:07.442 
14:04:07.448 ⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.
14:04:07.449 
14:04:07.449   To migrate automatically, run:
14:04:07.449   npx @next/codemod@canary middleware-to-proxy .
14:04:07.449 
14:04:07.449   Learn more: https://nextjs.org/docs/messages/middleware-to-proxy
14:04:07.488   Creating an optimized production build ...
14:04:16.004 ✓ Compiled successfully in 8.5s
14:04:16.004   Running TypeScript ...
14:04:22.354   Finished TypeScript in 6.4s ...
14:04:22.361   Collecting page data using 1 worker ...
14:04:22.925   Generating static pages using 1 worker (0/16) ...
14:04:23.434   Generating static pages using 1 worker (4/16) 
14:04:23.491   Generating static pages using 1 worker (8/16) 
14:04:23.767   Generating static pages using 1 worker (12/16) 
14:04:24.312 Error: Route "/deal-room/[dealId]/workspace": Next.js encountered URL data `usePathname()` in a Client Component outside of `<Suspense>`.
14:04:24.313 
14:04:24.314 This blocks prerendering because the value is only available at runtime.
14:04:24.314 
14:04:24.314 Ways to fix this:
14:04:24.316   - [stream] Wrap the component in `<Suspense fallback={...}>` so the hook value streams in after prerendering
14:04:24.316   - [block] Set `export const instant = false` to allow a blocking route
14:04:24.316 
14:04:24.316 Learn more: https://nextjs.org/docs/messages/blocking-prerender-client-hook
14:04:24.316     at <unknown> (src/components/deal-room/workspace/icon-rail.tsx:20:31)
14:04:24.316     at div (<anonymous>)
14:04:24.316     at div (<anonymous>)
14:04:24.317     at div (<anonymous>)
14:04:24.317     at body (<anonymous>)
14:04:24.317     at html (<anonymous>)
14:04:24.317   18 |
14:04:24.317   19 | export function IconRail() {
14:04:24.317 > 20 |   const pathname = usePathname();
14:04:24.317      |                               ^
14:04:24.317   21 |
14:04:24.317   22 |   return (
14:04:24.317   23 |     <aside className="flex w-12 shrink-0 flex-col items-center border-r border-[#E5E7EB] bg-white py-3"> {
14:04:24.317   digest: 'CLIENT_HOOK_DYNAMIC'
14:04:24.317 }
14:04:24.317 To get a more detailed stack trace and pinpoint the issue, try one of the following:
14:04:24.317   - Start the app in development mode by running `next dev`, then open "/deal-room/[dealId]/workspace" in your browser to investigate the error.
14:04:24.317   - Rerun the production build with `next build --debug-prerender` to generate better stack traces.
14:04:24.317 Error occurred prerendering page "/deal-room/[dealId]/workspace". Read more: https://nextjs.org/docs/messages/prerender-error
14:04:24.412 Export encountered an error on /(workspace)/deal-room/[dealId]/workspace/page: /deal-room/[dealId]/workspace, exiting the build.
14:04:24.461 Error: [BUILD_UTILS_SPAWN_1] Command "npm run build" exited with 1"