import { createFileRoute } from "@tanstack/react-router"

import { ProjectGrid } from "~/features/ProjectGrid.tsx"

export const Route = createFileRoute("/projects/")({
  component: ProjectListPage,
  head: () => ({
    meta: [
      { title: "Projects — Kostas Alexopoulos" },
      {
        name: "description",
        content:
          "Side projects and open-source work by Kostas Alexopoulos — from productivity tools to IDE plugins.",
      },
      { name: "og:title", content: "Projects — Kostas Alexopoulos" },
      { name: "og:description", content: "Side projects and open-source work by Kostas Alexopoulos." },
    ],
  }),
})

function ProjectListPage() {
  return <ProjectGrid />
}
