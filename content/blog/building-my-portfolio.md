---
title: "Building My Portfolio with React and TanStack Start"
description: "A look at the tech stack, design decisions, and lessons learned from building this portfolio site with React, TanStack Start, and Vite."
date: "2026-02-18"
tags: ["react", "typescript"]
draft: false
---

## The Stack

This portfolio is built with a deliberately simple stack:

- **React 19** for the UI
- **TanStack Start** for file-based routing and SSR
- **Vite** for blazing-fast builds
- **Plain CSS** with custom properties for theming

No CSS-in-JS, no utility frameworks, no state management libraries. Just React components, CSS files, and static data.

## File-Based Routing

TanStack Router's file-based routing is one of my favorite features. Each page is a file in `src/routes/`:

```typescript
// src/routes/projects.$slug.tsx
export const Route = createFileRoute("/projects/$slug")({
  component: ProjectPage,
  head: ({ params }) => {
    const project = Projects.find((p) => p.slug === params.slug)
    return {
      meta: [
        { title: `${project?.title} — Kostas Alexopoulos` },
      ],
    }
  },
})
```

The `$slug` in the filename becomes a route parameter — no manual route configuration needed.

## Design Tokens Over Utility Classes

I chose CSS custom properties over utility-class frameworks like Tailwind. The entire design system lives in a single `:root` block:

```css
:root {
    --color-body: #0C0A14;
    --color-surface: #161224;
    --color-primary: #7C3AED;
    --gradient-text: linear-gradient(135deg, #A78BFA 0%, #818CF8 100%);
    --font-default: "Inter", sans-serif;
    --font-monospace: "JetBrains Mono", monospace;
}
```

This approach has some real advantages:

> Design tokens make it trivial to support dark and light modes — just redefine the variables inside a media query and every component adapts automatically.

Light mode support is a single `@media (prefers-color-scheme: light)` block that overrides the same variables.

## Static Data, No CMS

All project and experience data lives in plain TypeScript arrays:

```typescript
export const Projects: Project[] = [
    {
        slug: "loryth",
        title: "Loryth",
        tags: ["python", "fastapi", "react"],
        description: "An open-source personal productivity platform...",
    },
    // ...
]
```

This is intentional. For a portfolio site, a CMS would be overkill. The data changes rarely, and having it in TypeScript means I get full type safety and IDE support. The blog posts, however, are authored in Markdown — a better fit for long-form content.

## Lessons Learned

A few things I'd do differently next time:

1. **Start with the design tokens.** I initially wrote raw color values everywhere and had to refactor them into variables later. Starting with tokens from day one saves time.
2. **Keep components small.** The biggest refactoring wins came from splitting large components into focused, composable pieces.
3. **Don't over-abstract early.** I started with a simple `Card` component and only added `CardHeader`/`CardContent` when the need became clear.

## Build Performance

One thing worth mentioning: the build is *fast*. A full production build takes under 3 seconds:

```bash
$ npm run build
vite build  1.2s
tsc --noEmit  1.5s
```

Vite's Rollup-based bundler handles tree-shaking and code splitting automatically. The final bundle is well under 200KB gzipped.
