import { createServerFn } from "@tanstack/react-start"

import type { BlogPost, BlogPostMeta } from "./BlogPost.ts"

async function parsePosts(): Promise<BlogPost[]> {
    const matter = (await import("gray-matter")).default
    const { Marked } = await import("marked")
    const { markedHighlight } = await import("marked-highlight")
    const hljs = (await import("highlight.js")).default

    const rawPosts = import.meta.glob("/content/blog/*.md", {
        eager: true,
        query: "?raw",
        import: "default",
    }) as Record<string, string>

    const marked = new Marked(
        markedHighlight({
            langPrefix: "hljs language-",
            highlight(code, lang) {
                if (lang === "mermaid") {
                    return code
                }
                const language = hljs.getLanguage(lang) ? lang : "plaintext"
                return hljs.highlight(code, { language }).value
            },
        }),
    )

    marked.use({
        renderer: {
            code({ text, lang }) {
                if (lang === "mermaid") {
                    return `<pre class="mermaid">${text}</pre>`
                }
                return false as unknown as string
            },
        },
    })

    const posts: BlogPost[] = []

    for (const [path, raw] of Object.entries(rawPosts)) {
        const slug = path.split("/").pop()!.replace(/\.md$/, "")
        const { data, content } = matter(raw)

        if (data.draft) continue

        const html = marked.parse(content) as string
        const words = content.trim().split(/\s+/).length
        const readingTime = Math.max(1, Math.round(words / 200))

        posts.push({
            slug,
            title: data.title,
            description: data.description,
            date: data.date,
            tags: data.tags ?? [],
            draft: data.draft ?? false,
            readingTime,
            html,
        })
    }

    posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return posts
}

export const fetchBlogPosts = createServerFn().handler(
    async (): Promise<BlogPostMeta[]> => {
        const posts = await parsePosts()
        return posts.map(({ html: _, ...meta }) => meta)
    },
)

export const fetchBlogPost = createServerFn({ method: "GET" })
    .inputValidator((input: unknown) => {
        if (typeof input !== "string") throw new Error("slug must be a string")
        return input
    })
    .handler(async ({ data: slug }): Promise<BlogPost | null> => {
        const posts = await parsePosts()
        return posts.find((p) => p.slug === slug) ?? null
    })
