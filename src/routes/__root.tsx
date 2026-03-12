import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router'
import { track } from '../lib/analytics'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Prerender Hang Repro' },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  track('page_view')

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <nav>
          <a href="/">Home</a> | <a href="/about">About</a> |{' '}
          <a href="/terms">Terms</a>
        </nav>
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
