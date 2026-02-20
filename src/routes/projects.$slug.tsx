import { createFileRoute } from "@tanstack/react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub } from "@fortawesome/free-brands-svg-icons"

import { Projects, useProject } from "~/api/useProjects.ts"
import { Carousel, CarouselItem } from "~/components/Carousel.tsx"
import { TagGroup } from "~/components/TagGroup.tsx"
import { TagBySlug } from "~/features/TagBySlug.tsx"

import "~/styles/project-page.css"

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectPage,
  head: ({ params }) => {
    const project = Projects.find((p) => p.slug === params.slug)
    const title = project
      ? `${project.title} — Kostas Alexopoulos`
      : "Project — Kostas Alexopoulos"
    const description = project?.description?.trim() ?? ""
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "og:title", content: title },
        { name: "og:description", content: description },
      ],
    }
  },
})

function ProjectPage() {
  const { slug } = Route.useParams()
  const project = useProject(slug)

  if (!project) {
    return <div>Page Not Found</div>
  }

  return (
    <div className="project-page">
      <div className="project-page__header">
        <h2 className="project-page__title">{project.title}</h2>
        <div className="project-page__links">
          {project.githubUrl && (
            <a
              className="project-page__link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source on GitHub"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
          )}
        </div>
      </div>

      <TagGroup>
        {project.tags.map((tag) => (
          <TagBySlug key={tag} slug={tag} />
        ))}
      </TagGroup>
      <p className="project-page__description">{project.description}</p>

      {project.screenshots.length > 0 && (
        <>
          <h2>Screenshots</h2>
          <Carousel>
            {project.screenshots.map((screenshot, idx) => (
              <CarouselItem
                key={idx}
                src={screenshot.src}
                title={screenshot.title}
                description={screenshot.description}
              />
            ))}
          </Carousel>
        </>
      )}

      {project.features.length > 0 && (
        <>
          <h2>Features</h2>
          {project.features.map((feature, idx) => (
            <section className="project-page__feature" key={idx}>
              <h3>{feature.title}</h3>
              {feature.description && <p>{feature.description}</p>}
              <Carousel>
                {feature.screenshots.map((screenshot, idx) => (
                  <CarouselItem
                    key={idx}
                    src={screenshot.src}
                    title={screenshot.title}
                    description={screenshot.description}
                  />
                ))}
              </Carousel>
            </section>
          ))}
        </>
      )}
    </div>
  )
}
