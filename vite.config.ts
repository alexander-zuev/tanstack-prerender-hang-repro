import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Minimal reproducer for https://github.com/TanStack/router/issues/6602
 *
 * `vite build` hangs indefinitely after prerendering completes.
 *
 * Root cause: The prerender preview server loads the SSR bundle which
 * imports modules with persistent handles (analytics flush intervals,
 * auth session timers, etc.). After prerendering, the preview HTTP server
 * is closed, but application-level handles from imported modules keep
 * the Node.js event loop alive.
 *
 * Additionally, transformStreamWithRouter creates un-unref'd setTimeout
 * handles (60s) per prerendered page that are never cleaned up.
 *
 * In production setups, this is triggered by @cloudflare/vite-plugin
 * (miniflare), PostHog, better-auth, Sentry, and similar libraries.
 */
export default defineConfig({
  plugins: [
    tanstackStart({
      router: {
        entry: './router.tsx',
        generatedRouteTree: './routeTree.gen.ts',
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
        filter: ({ path }) => path === '/about' || path === '/terms',
      },
    }),
    react(),
  ],
})
