import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/terms')({
  component: () => (
    <div>
      <h1>Terms</h1>
      <p>This page is also prerendered at build time.</p>
    </div>
  ),
})
