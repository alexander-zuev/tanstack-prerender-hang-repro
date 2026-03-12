import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: () => (
    <div>
      <h1>About</h1>
      <p>This page is prerendered at build time.</p>
    </div>
  ),
})
