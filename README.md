# TanStack Start Prerender Hang Reproducer

Minimal reproduction for [TanStack/router#6602](https://github.com/TanStack/router/issues/6602).

## Bug

`vite build` hangs indefinitely after prerendering completes. The build output shows all pages prerendered successfully, but the Node.js process never exits.

## Root Cause

The prerender preview server loads the full SSR bundle, which imports application modules. If any module creates persistent handles at import time (analytics flush intervals, auth session timers, WebSocket connections), those handles keep the Node.js event loop alive after the preview server is closed.

Additionally, `transformStreamWithRouter` in `@tanstack/router-core` creates `setTimeout` handles (60s lifetime + serialization timeout per page) without calling `.unref()`. These timers are never cleaned up because `onSerializationFinished` doesn't fire during prerender.

In production, this is triggered by common libraries like PostHog (flush interval), better-auth (session refresh), Sentry, and similar SDKs.

## Reproduce

```bash
pnpm install
pnpm build
```

After you see "Prerendered 2 pages", wait — the process will **not** exit. You'll need `Ctrl+C`.

The `src/lib/analytics.ts` simulates what PostHog/auth SDKs do: create a `setInterval` at module scope.

## Expected

`vite build` should exit with code 0 after prerendering completes.

## Suggested Fix

Two complementary fixes:

1. **Add `.unref()` to all `setTimeout` calls in `transformStreamWithRouter.ts`** so safety timeouts don't prevent process exit:

```diff
  lifetimeTimeoutHandle = setTimeout(() => { ... }, lifetimeMs);
+ lifetimeTimeoutHandle.unref();
```

2. **Force-close the preview server process after prerendering** — the preview server is ephemeral (only used during build), so graceful shutdown of application-level resources is unnecessary. A `process.exit(0)` after the preview server closes would handle all cases, including persistent handles from third-party libraries that users cannot control.

## Environment

- `@tanstack/react-start`: 1.166.6
- `@tanstack/router-core`: 1.166.2
- `vite`: 7.3.1
- Node.js: v22
