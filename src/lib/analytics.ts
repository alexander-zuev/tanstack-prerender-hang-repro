/**
 * Simulates a library that creates persistent handles at import time.
 *
 * Real-world examples:
 * - PostHog analytics (flush interval)
 * - Auth libraries (session refresh timer)
 * - WebSocket-based sync engines
 *
 * When imported in the root route, this runs during prerender and
 * keeps the Node.js event loop alive after the build completes.
 */

// This is what analytics/auth SDKs do internally — create periodic timers
const flushInterval = setInterval(() => {
  // Simulates PostHog's periodic event flush
}, 30_000)

export function track(event: string) {
  console.log(`[analytics] ${event}`)
}

export function shutdown() {
  clearInterval(flushInterval)
}
