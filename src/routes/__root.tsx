import "@fontsource/inter"
import "@fontsource/inter/500.css"
import "@fontsource/inter/600.css"
import "@fontsource/inter/700.css"
import "@fontsource/jetbrains-mono"
import "@fontsource/jetbrains-mono/500.css"

import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router"

import { Footer } from "~/components/Footer.tsx"
import { Navigation } from "~/components/Navigation.tsx"
import appCss from "~/styles/app.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "Kostas Alexopoulos — Senior Software Engineer" },
      {
        name: "description",
        content:
          "Senior Software Engineer with 8+ years of experience building enterprise systems with Python, Kotlin, and TypeScript.",
      },
      { name: "og:site_name", content: "Kostas Alexopoulos" },
      { name: "og:type", content: "website" },
      { name: "og:image", content: "/avatar.webp" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico" },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="app-container">
        <Outlet />
      </main>
      <Footer />
    </RootDocument>
  )
}

function NotFoundComponent() {
  return (
    <RootDocument>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="app-container">
        <div>Page Not Found</div>
      </main>
      <Footer />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
