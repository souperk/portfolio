import { createFileRoute } from "@tanstack/react-router"

import { ProjectGrid } from "~/features/ProjectGrid.tsx"

export const Route = createFileRoute("/projects/")({
  component: ProjectListPage,
})

function ProjectListPage() {
  return <ProjectGrid />
}
