import { createFileRoute, Link } from "@tanstack/react-router"

import { fetchBlogPosts } from "~/api/useBlogPosts.ts"
import { EducationList } from "~/features/EducationList.tsx"
import { ExperienceList } from "~/features/ExperienceList.tsx"
import { Introduction } from "~/features/Introduction.tsx"
import { ProjectGrid } from "~/features/ProjectGrid.tsx"
import { RecentPosts } from "~/features/RecentPosts.tsx"

export const Route = createFileRoute("/home")({
  component: HomePage,
  loader: async () => {
    const posts = await fetchBlogPosts()
    return { recentPosts: posts.slice(0, 3) }
  },
  head: () => ({
    meta: [
      { title: "Kostas Alexopoulos — Senior Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Kostas Alexopoulos — Senior Software Engineer with 8+ years building enterprise systems with Python, Kotlin, and TypeScript.",
      },
      { name: "og:title", content: "Kostas Alexopoulos — Senior Software Engineer" },
      { name: "og:description", content: "Portfolio of Kostas Alexopoulos — Senior Software Engineer with 8+ years building enterprise systems." },
    ],
  }),
})

function HomePage() {
  const { recentPosts } = Route.useLoaderData()

  return (
    <div className="home-page">
      <Introduction />
      <h2 className="gradient-text">Projects</h2>
      <ProjectGrid featuredOnly />
      <Link to="/projects" className="view-all-link">
        View All Projects &rarr;
      </Link>
      <h2 className="gradient-text">Recent Posts</h2>
      <RecentPosts posts={recentPosts} />
      <Link to="/blog" className="view-all-link">
        View All Posts &rarr;
      </Link>
      <h2 className="gradient-text">Experience</h2>
      <ExperienceList />
      <h2 className="gradient-text">Education</h2>
      <EducationList />
    </div>
  )
}
