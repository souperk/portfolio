export interface BlogPostMeta {
    slug: string
    title: string
    description: string
    date: string
    tags: string[]
    draft: boolean
    readingTime: number
}

export interface BlogPost extends BlogPostMeta {
    html: string
}
