import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/articles")({
  component: ArticleListPage,
})

function ArticleListPage() {
  return (
    <div className="blog-page">
      Blog!
    </div>
  )
}
