import { Link } from "@tanstack/react-router"

import type { BlogPostMeta } from "~/api/BlogPost.ts"
import { Card, CardContent } from "~/components/Card.tsx"
import { Tag, TagContent } from "~/components/Tag.tsx"
import { TagGroup } from "~/components/TagGroup.tsx"

import "./BlogPostCard.css"

export interface BlogPostCardProps {
    post: BlogPostMeta
}

export function BlogPostCard({ post }: BlogPostCardProps) {
    const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    })

    return (
        <Card className="blog-post-card">
            <CardContent>
                <div className="blog-post-card__title">
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                        {post.title}
                    </Link>
                </div>
                <div className="blog-post-card__meta">
                    <span>{formattedDate}</span>
                    <span className="blog-post-card__separator">&middot;</span>
                    <span>{post.readingTime} min read</span>
                </div>
            </CardContent>
            <CardContent className="blog-post-card__description">
                {post.description}
            </CardContent>
            <CardContent className="blog-post-card__tags">
                <TagGroup>
                    {post.tags.map((tag) => (
                        <Tag key={tag}>
                            <TagContent>{tag}</TagContent>
                        </Tag>
                    ))}
                </TagGroup>
            </CardContent>
        </Card>
    )
}
