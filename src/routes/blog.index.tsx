import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router"

import { fetchBlogPosts } from "~/api/useBlogPosts.ts"
import { BlogPostCard } from "~/features/BlogPostCard.tsx"

import "~/styles/blog-list-page.css"

export const Route = createFileRoute("/blog/")({
    component: BlogListPage,
    loader: () => fetchBlogPosts(),
    validateSearch: (search: Record<string, unknown>): { tag?: string } => {
        const tag = typeof search.tag === "string" ? search.tag : undefined
        return tag ? { tag } : {}
    },
    head: () => ({
        meta: [
            { title: "Blog — Kostas Alexopoulos" },
            {
                name: "description",
                content:
                    "Articles on software engineering, architecture, Python, and lessons learned from building real systems.",
            },
            { name: "og:title", content: "Blog — Kostas Alexopoulos" },
            {
                name: "og:description",
                content:
                    "Articles on software engineering, architecture, Python, and lessons learned from building real systems.",
            },
        ],
    }),
})

function BlogListPage() {
    const posts = Route.useLoaderData()
    const { tag: activeTag } = useSearch({ from: "/blog/" })
    const navigate = useNavigate()

    const allTags = [...new Set(posts.flatMap((p) => p.tags))].sort()

    const filteredPosts = activeTag
        ? posts.filter((p) => p.tags.includes(activeTag))
        : posts

    function handleTagClick(tag: string | undefined) {
        navigate({
            to: "/blog",
            search: tag ? { tag } : {},
        })
    }

    return (
        <div className="blog-list-page">
            <h2 className="gradient-text">Blog</h2>

            <div className="blog-list-page__filter-bar">
                <button
                    className="blog-list-page__filter-chip"
                    {...(!activeTag ? { "data-active": "" } : {})}
                    onClick={() => handleTagClick(undefined)}
                >
                    All
                </button>
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        className="blog-list-page__filter-chip"
                        {...(activeTag === tag ? { "data-active": "" } : {})}
                        onClick={() => handleTagClick(tag)}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="blog-list-page__posts">
                {filteredPosts.map((post) => (
                    <BlogPostCard key={post.slug} post={post} />
                ))}
            </div>
        </div>
    )
}
