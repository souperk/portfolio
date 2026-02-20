import { Project } from "./Project.ts"

export const Projects: Project[] = [
    {
        slug: "loryth", title: "Loryth",
        tags: ["python", "fastapi", "sqlalchemy", "react", "typescript", "postgresql", "rabbitmq", "docker"],
        duration: "2021 - Present",
        description: `
            An open-source, self-hosted personal productivity platform built on a
            microservices architecture. Loryth integrates task management, a knowledge
            base, grocery planning, journaling, and AI assistance into a unified
            system — designed for users who want full ownership of their personal data
            without relying on fragmented corporate services.
        `,
        screenshots: [
            { title: "Homepage", src: "/screenshots/loryth-homepage.png", },
        ],
        features: [
            {
                title: "Issue Tracking",
                description: `
                    Organize work with projects, customizable workflows, and hierarchical
                    issues. Define custom statuses and transitions to match your process,
                    and break down complex tasks into subtask trees.
                `,
                screenshots: [
                    { title: "Project List", src: "/screenshots/loryth-project-list.png", },
                    { title: "Project", src: "/screenshots/loryth-project.png", },
                ]
            },
            {
                title: "Knowledge Base",
                description: `
                    A personal wiki with versioned documents, bidirectional linking, and a
                    graph view for exploring connections. Supports rich text editing via
                    TipTap, source markdown editing, frontmatter metadata, and full revision
                    history with one-click restore.
                `,
                screenshots: [],
            },
            {
                title: "Grocery Management",
                description: `
                    Plan meals, manage recipes, and track inventory in one place. Includes
                    an ingredient catalog, barcode-based product lookup, shopping trips with
                    real-time status tracking, batch inventory with expiry alerts, and a
                    step-by-step cook mode.
                `,
                screenshots: [],
            },
            {
                title: "Journal",
                description: `
                    Track habits, mood, health metrics, and more through customizable typed
                    metrics (numeric, rating, enum, text). Includes automatic rollup
                    aggregations, trend insights, media attachments, entry revision history,
                    and an offline-sync ready design.
                `,
                screenshots: [],
            },
            {
                title: "AI Assistant",
                description: `
                    A conversational AI layer with multi-turn threads, tool/plugin registry,
                    and a RAG pipeline powered by pgvector embeddings. Ingest knowledge base
                    documents for semantic search and context-aware responses.
                `,
                screenshots: [],
            },
            {
                title: "Drive",
                description: `
                    An integrated filesystem for organizing and storing project files.
                    Upload, manage, and share documents and resources with collaborators.
                `,
                screenshots: [
                    { title: "Drive (grid)", src: "/screenshots/loryth-drive-grid.png", },
                    { title: "Drive (list)", src: "/screenshots/loryth-drive-list.png", },
                ]
            },
            {
                title: "Notifications",
                description: `
                    Multi-channel notification delivery (email, in-app inbox) with
                    template-based messaging and event-driven dispatch via RabbitMQ.
                `,
                screenshots: [],
            },
        ],
        isFeatured: true,
    },
    {
        slug: "going-merry", title: "Going Merry",
        tags: ["python", "flask", "react", "typescript", "postgresql", "docker"],
        duration: "Mar 2023 - Aug 2023 (5 months)",
        description: `
            An open-source ride-sharing platform for Greece, named after the Straw Hat
            Pirates' first ship in One Piece. Inspired by the 2023 Tempi rail disaster,
            which highlighted the lack of reliable alternative transportation options in
            Greece, Going Merry was built to connect drivers and passengers for
            long-distance rides with a focus on privacy and trust.
        `,
        screenshots: [
            { title: "Homepage", src: "/screenshots/going-merry-search.png", },
            { title: "User Profile", src: "/screenshots/going-merry-user-profile.png", },
            { title: "User Reviews", src: "/screenshots/going-merry-user-reviews.png", },
            { title: "User History", src: "/screenshots/going-merry-user-history.png", },
        ],
        features: [
            {
                title: "Trip Search",
                description: `
                    Find rides ranked by route compatibility using a Haversine-based detour
                    distance algorithm. Results are ordered by how little detour a shared
                    ride would add, displayed on an interactive Leaflet map with live routing.
                `,
                screenshots: [],
            },
            {
                title: "Trust & Safety",
                description: `
                    A review system with approval-based ratings (positive, neutral, negative),
                    customizable tags, and aggregated statistics per user. Designed to build
                    trust between strangers sharing rides.
                `,
                screenshots: [],
            },
            {
                title: "Privacy-First Design",
                description: `
                    Auto-generated usernames protect identity by default, with authentication
                    handled through Keycloak (OAuth2/OIDC). Users control what personal
                    information they share.
                `,
                screenshots: [],
            },
            {
                title: "Route Subscriptions",
                description: `
                    Subscribe to routes and get notified when a matching ride becomes
                    available, with configurable date ranges and location filters.
                `,
                screenshots: [],
            },
        ],
        isFeatured: false,
    },
    {
        slug: "pycharm-sqlalchemy-plugin",
        title: "PyCharm SQLAlchemy Plugin",
        description: `
            A PyCharm plugin that fixes type resolution for SQLAlchemy 2.0's Mapped[T]
            annotations. PyCharm incorrectly flags valid SQLAlchemy code as type errors
            — this plugin hooks into the IDE's type provider system to correctly resolve
            mapped attributes on both instances and classes, supporting features like
            @hybrid_property and @declared_attr. A weekend hack that picked up 20 stars
            on GitHub.
        `,
        duration: "Feb 2024 (weekend project)",
        githubUrl: "https://github.com/souperk/pycharm-sqlalchemy-plugin",
        tags: ["kotlin", "pycharm"],
        screenshots: [],
        features: [
            {
                title: "Mapped Type Resolution",
                description: `
                    Correctly resolves Mapped[T] attributes: returns T on instances (for
                    assignments) and InstrumentedAttribute[T] on classes (for query building).
                    Handles inheritance and mixins.
                `,
                screenshots: [],
            },
            {
                title: "Hybrid Property Support",
                description: `
                    Recognizes @hybrid_property and @declared_attr decorators, distinguishing
                    between instance access (returns the value type) and class access (returns
                    ColumnElement[T] for query expressions).
                `,
                screenshots: [],
            },
            {
                title: "Binary Expression Fix",
                description: `
                    Fixes type checking for equality comparisons like Entity.column == value,
                    which PyCharm incorrectly flags. Uses a type checker extension that hooks
                    into PyCharm's internal evaluation to resolve the correct return type.
                `,
                screenshots: [],
            },
        ],
        isFeatured: true,
    },
    {
        slug: "souperk-portfolio", title: "Portfolio", description: "This portfolio website.",
        duration: "Oct 2024",
        githubUrl: "https://github.com/souperk/portfolio",
        tags: ["react", "vite"],
        screenshots: [],
        features: [],
        isFeatured: false,
    },
    {
        slug: "tensorflow-demand-driven-execution",
        title: "TensorFlow: Demand-Driven Execution",
        description: `
            An alternative executor for TensorFlow that replaces the default breadth-first
            (eager) graph execution with a demand-driven, depth-first approach. By propagating
            demand backward from output nodes, intermediate results are consumed sooner and
            freed earlier — dramatically reducing peak memory usage during operations like
            backpropagation, where standard execution forces early activations to persist
            until the very end of the backward pass. Developed as an undergraduate research
            project at the University of Athens, with a working prototype showing promising
            memory reduction results.
        `,
        duration: "2017",
        tags: ["cpp", "python", "tensorflow"],
        screenshots: [],
        features: [
            {
                title: "Demand-Driven Executor",
                description: `
                    Replaces TensorFlow's FIFO-based node scheduling with depth-first execution
                    driven by output demand. Instead of computing all available nodes breadth-first,
                    the executor starts from the requested output and recursively triggers only the
                    computations needed, in the order they're consumed.
                `,
                screenshots: [],
            },
            {
                title: "Memory Optimization",
                description: `
                    Reduces peak memory footprint by freeing intermediate results as soon as
                    they're consumed, rather than holding them until all downstream nodes are
                    scheduled. Enables a trade-off between storage and recomputation — results
                    can be dropped and recalculated on demand instead of persisted.
                `,
                screenshots: [],
            },
        ],
        isFeatured: false,
    },
    {
        slug: "sigmod-2020",
        title: "SIGMOD 2020 Database Programming Contest",
        description: `
            Represented the University of Athens in the ACM SIGMOD 2020 Programming Contest,
            an entity resolution challenge requiring participants to match duplicate product
            specifications across 24 e-commerce websites. The system needed to identify which
            of ~30,000 camera product listings referred to the same real-world product,
            evaluated by F-measure on a secret held-out dataset.
        `,
        duration: "2020",
        tags: ["python", "tensorflow"],
        screenshots: [],
        features: [
            {
                title: "Entity Resolution Pipeline",
                description: `
                    Combined a graph-based approach for identifying structurally similar entities
                    with an encoder-decoder model that produced similarity scores between product
                    specifications. The graph captured relationships between candidate matches,
                    while the neural model provided the similarity weights to drive final
                    clustering decisions.
                `,
                screenshots: [],
            },
            {
                title: "Contest Format",
                description: `
                    Competed as a 5-person team with a 12-hour training budget and 12-hour
                    resolution window. Solutions were ranked by F-measure (harmonic mean of
                    precision and recall) on held-out evaluation data disjoint from training labels.
                `,
                screenshots: [],
            },
        ],
        isFeatured: false,
    },
]

export function useProjects(): Project[] {
    return Projects
}

export function useProject(slug: string): Project | undefined {
    return Projects.find(x => x.slug === slug)
}
