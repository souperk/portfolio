import { createFileRoute } from "@tanstack/react-router"

import { EducationList } from "~/features/EducationList.tsx"
import { ExperienceList } from "~/features/ExperienceList.tsx"
import { ProjectGrid } from "~/features/ProjectGrid.tsx"

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => ({
    meta: [
      { title: "Resume — Kostas Alexopoulos" },
      {
        name: "description",
        content:
          "Professional experience, education, and projects of Kostas Alexopoulos — Senior Software Engineer.",
      },
      { name: "og:title", content: "Resume — Kostas Alexopoulos" },
      { name: "og:description", content: "Professional experience, education, and projects of Kostas Alexopoulos." },
    ],
  }),
})

function ResumePage() {
  return (
    <div className="resume-page">
      <h2>Experience</h2>
      <ExperienceList />
      <h2>Education</h2>
      <EducationList />
      <h2>Projects</h2>
      <ProjectGrid featuredOnly />
    </div>
  )
}
