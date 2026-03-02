import { Link } from "@tanstack/react-router"

import type { BlogPostMeta } from "~/api/BlogPost.ts"
import { Card, CardContent } from "~/components/Card.tsx"

import "./RecentPosts.css"

export function RecentPosts({ posts }: { posts: BlogPostMeta[] }) {
    if (posts.length === 0) return null

    return (
        <div className="recent-posts">
            <div className="recent-posts__grid">
                {posts.map((post) => {
                    const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                    })

                    return (
                        <Card key={post.slug} className="recent-posts__card">
                            <CardContent>
                                <div className="recent-posts__card-title">
                                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                                        {post.title}
                                    </Link>
                                </div>
                                <div className="recent-posts__card-meta">
                                    <span>{formattedDate}</span>
                                    <span className="recent-posts__separator">&middot;</span>
                                    <span>{post.readingTime} min read</span>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
