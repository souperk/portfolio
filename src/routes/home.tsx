import { createFileRoute } from "@tanstack/react-router"

import { EducationList } from "~/features/EducationList.tsx"
import { ExperienceList } from "~/features/ExperienceList.tsx"
import { Introduction } from "~/features/Introduction.tsx"
import { ProjectGrid } from "~/features/ProjectGrid.tsx"

export const Route = createFileRoute("/home")({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="home-page">
      <Introduction />
      <h2 className="gradient-text">Projects</h2>
      <ProjectGrid featuredOnly />
      <h2 className="gradient-text">Experience</h2>
      <ExperienceList />
      <h2 className="gradient-text">Education</h2>
      <EducationList />
    </div>
  )
}
