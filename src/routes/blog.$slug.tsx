import { memo, useEffect, useRef } from "react"
import { createFileRoute } from "@tanstack/react-router"

import { fetchBlogPost } from "~/api/useBlogPosts.ts"
import { Tag, TagContent } from "~/components/Tag.tsx"
import { TagGroup } from "~/components/TagGroup.tsx"

import "~/styles/blog-post-page.css"

export const Route = createFileRoute("/blog/$slug")({
    component: BlogPostPage,
    loader: ({ params }) => fetchBlogPost({ data: params.slug }),
    head: ({ loaderData }) => {
        const title = loaderData
            ? `${loaderData.title} — Kostas Alexopoulos`
            : "Blog — Kostas Alexopoulos"
        const description = loaderData?.description ?? ""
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

let renderCounter = 0

const ProseContent = memo(function ProseContent({ html }: { html: string }) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = ref.current
        if (!container) return

        const elements = container.querySelectorAll<HTMLPreElement>("pre.mermaid")
        if (elements.length === 0) return

        let cancelled = false
        const batch = ++renderCounter

        import("mermaid").then(async (mod) => {
            if (cancelled) return
            const mermaid = mod.default
            mermaid.initialize({
                startOnLoad: false,
                theme: "base",
                themeVariables: {
                    // Backgrounds
                    background: "#0C0A14",
                    mainBkg: "#1E1832",
                    secondBkg: "#161224",
                    tertiaryColor: "#251D3A",

                    // Text
                    primaryTextColor: "rgba(255, 255, 255, 0.92)",
                    secondaryTextColor: "rgba(255, 255, 255, 0.70)",
                    tertiaryTextColor: "rgba(255, 255, 255, 0.70)",
                    titleColor: "rgba(255, 255, 255, 0.92)",
                    textColor: "rgba(255, 255, 255, 0.92)",

                    // Borders & lines
                    primaryBorderColor: "#9B5DE5",
                    secondaryBorderColor: "#7C3AED",
                    tertiaryBorderColor: "#4338CA",
                    lineColor: "#9B5DE5",
                    nodeBorder: "#9B5DE5",

                    // Primary palette
                    primaryColor: "#1E1832",
                    secondaryColor: "#161224",

                    // Flowchart
                    clusterBkg: "rgba(124, 58, 237, 0.06)",
                    clusterBorder: "#4338CA",
                    edgeLabelBackground: "#161224",

                    // Sequence diagrams
                    actorBkg: "#1E1832",
                    actorBorder: "#9B5DE5",
                    actorTextColor: "rgba(255, 255, 255, 0.92)",
                    actorLineColor: "#4338CA",
                    signalColor: "rgba(255, 255, 255, 0.92)",
                    signalTextColor: "rgba(255, 255, 255, 0.92)",
                    labelBoxBkgColor: "#1E1832",
                    labelBoxBorderColor: "#9B5DE5",
                    labelTextColor: "rgba(255, 255, 255, 0.92)",
                    loopTextColor: "rgba(255, 255, 255, 0.70)",
                    activationBorderColor: "#9B5DE5",
                    activationBkgColor: "#251D3A",
                    sequenceNumberColor: "#fff",

                    // Notes
                    noteBkgColor: "#251D3A",
                    noteTextColor: "rgba(255, 255, 255, 0.85)",
                    noteBorderColor: "#7C3AED",

                    // Fonts
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                },
            })
            for (let i = 0; i < elements.length; i++) {
                if (cancelled) return
                const el = elements[i]
                const code = el.textContent ?? ""
                const { svg } = await mermaid.render(`mermaid-b${batch}-${i}`, code)
                el.innerHTML = svg
            }
        })

        return () => {
            cancelled = true
        }
    }, [html])

    return <div ref={ref} className="prose" dangerouslySetInnerHTML={{ __html: html }} />
})

function BlogPostPage() {
    const post = Route.useLoaderData()

    if (!post) {
        return <div>Post Not Found</div>
    }

    const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    })

    return (
        <article className="blog-post-page">
            <header className="blog-post-page__header">
                <h1 className="blog-post-page__title">{post.title}</h1>
                <div className="blog-post-page__meta">
                    <span>{formattedDate}</span>
                    <span className="blog-post-page__separator">&middot;</span>
                    <span>{post.readingTime} min read</span>
                </div>
                <div className="blog-post-page__tags">
                    <TagGroup>
                        {post.tags.map((tag) => (
                            <Tag key={tag}>
                                <TagContent>{tag}</TagContent>
                            </Tag>
                        ))}
                    </TagGroup>
                </div>
            </header>
            <ProseContent html={post.html} />
        </article>
    )
}
