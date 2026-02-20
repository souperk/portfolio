import { Project } from "./Project.ts"

export const Projects: Project[] = [
    {
        slug: "loryth", title: "Loryth",
        tags: ["python", "flask", "react", "chakra-ui", "postgresql",],
        duration: "2021 - Present",
        description: `
            A personal productivity suite featuring an issue tracker, a calendar,
            and a journal.
        `,
        screenshots: [
            { title: "Homepage", src: "/screenshots/loryth-homepage.png", },
        ],
        features: [
            {
                title: "Issue Tracking",
                description: `
                    Set up projects and invite collaborators. Manage tasks, track issues,
                    and monitor progress within a shared workspace.
                `,
                screenshots: [
                    { title: "Project List", src: "/screenshots/loryth-project-list.png", },
                    { title: "Project", src: "/screenshots/loryth-project.png", },
                ]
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
                title: "Time Tracking",
                description: `
                    Log hours into customizable categories and gain insights through
                    built-in analytics. Understand time allocation across tasks and
                    projects to support resource planning and scheduling decisions.
                `,
                screenshots: [],
            },
        ],
        isFeatured: true,
    },
    {
        slug: "going-merry", title: "Going Merry",
        tags: ["python", "flask", "react", "postgresql"],
        duration: "Mar 2023 - Aug 2023 (5 months)",
        description: `
            A ride sharing platform.
        `,
        screenshots: [
            { title: "Homepage", src: "/screenshots/going-merry-search.png", },
            { title: "User Profile", src: "/screenshots/going-merry-user-profile.png", },
            { title: "User Reviews", src: "/screenshots/going-merry-user-reviews.png", },
            { title: "User History", src: "/screenshots/going-merry-user-history.png", },
        ],
        features: [],
        isFeatured: false,
    },
    {
        slug: "pycharm-sqlalchemy-plugin",
        title: "PyCharm SQLAlchemy Plugin",
        description: `A plugin for the PyCharm IDE that provides typing support for
        Python's popular ORM library SQLAlchemy.`,
        duration: "Mar 2024 (1 month)",
        githubUrl: "https://github.com/souperk/pycharm-sqlalchemy-plugin",
        tags: ["kotlin", "pycharm"],
        screenshots: [],
        features: [],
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
        description: "A demand-driven executor for TensorFlow, developed as an undergraduate thesis project.",
        duration: "2017",
        tags: ["cpp", "python", "tensorflow"],
        screenshots: [],
        features: [],
        isFeatured: false,
    },
    {
        slug: "sigmod-2020",
        title: "SIGMOD 2020 Database Programming Contest",
        description: `
            Represented the University of Athens for the SIGMOD 2020 database programming contest,
            which required the implementation of an AI-based entity resolution 
            algorithm for unstructured online product data.
        `,
        duration: "2020",
        tags: ["python", "tensorflow"],
        screenshots: [],
        features: [],
        isFeatured: false,
    },
]

export function useProjects(): Project[] {
    return Projects
}

export function useProject(slug: string): Project | undefined {
    return Projects.find(x => x.slug === slug)
}