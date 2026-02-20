import { Experience } from "./Experience.ts"

const Experiences: Experience[] = [
    {
        slug: "plum",
        position: "Software Engineer",
        company: "Plum",
        companyLogo: "/icons/logo-plum.svg",
        start: "Nov 2024",
        end: "Present",
        duration: "1 year 3 months",
        location: "Athens (Hybrid)",
        jobType: "Full-time",
        description: "",
        responsibilities: [
            "Led a cross-functional working group improving database performance, delivering measurable reductions in query latency and load.",
            "Drove growth engineering initiatives for referrals and onboarding, building data pipelines, instrumentation, and experiments to enable data‑driven decisions.",
            "Contributed to company-wide Kotlin adoption, creating guidelines, templates, and migration support.",
            "Authored technical design documents and architecture decision records to align stakeholders and de-risk delivery.",
            "Initiated and ran a knowledge-sharing program on SQLAlchemy best practices, raising code quality and consistency.",
            "Mentored engineers and conducted technical interviews, improving hiring quality and team onboarding.",
            "Collaborated closely with PMs and Designers to scope, plan, and deliver features end-to-end."
        ],
        tags: [
            "python", "flask", "sqlalchemy", "celery",
            "kotlin",
            "k8s", "docker", "helm",
            "postgresql", "rabbitmq",
            "git"
        ],

    },
    {
        slug: "forallsecure",
        position: "Software Engineer",
        company: "ForAllSecure",
        companyLogo: "/icons/logo-mayhem.png",
        start: "Dec 2021",
        end: "Jul 2024",
        duration: "2 years 9 months",
        location: "Pittsburgh (Remote)",
        jobType: "Full-time",
        description: "",
        responsibilities: [
            "Responded to production incidents as on-call engineer, maintaining service reliability across the operations rotation.",
            "Modernized the web development stack using React and Chakra UI.",
            "Researched the applications of Multi-Armed Bandit (MAB) scheduling for black-box fuzzing.",
            "Took ownership of the job scheduling component, utilizing Python, Celery, and RabbitMQ.",
            "Implemented automated performance benchmarking using Python and Jenkins.",
            "Integrated over 500 open-source projects into Mayhem’s grey-box fuzzing solution.",
            "Maintained and hardened third-party dependencies (RabbitMQ, PostgreSQL) in accordance with\nGameWarden’s cybersecurity guidelines.",
        ],
        tags: [
            "python", "flask", "sqlalchemy", "celery",
            "typescript", "react", "chakra-ui",
            "k8s", "docker", "helm",
            "postgresql", "rabbitmq",
            "git"
        ],
    },
    {
        slug: "sgdigital",
        position: "Senior Software Engineer",
        company: "SG Digital",
        companyLogo: "/icons/logo-sgdigital.png",
        start: "Feb 2021",
        end: "Nov 2021",
        duration: "9 months",
        location: "Athens (Remote)",
        jobType: "Full-time",
        description: "",
        responsibilities: [
            "Integrated authentication services across regional iGaming platforms using Python and Django, reducing partner onboarding time.",
            "Built real-time service health monitoring with Python and Prometheus, providing observability across distributed microservices.",
            "Implemented UKGC and MGA regulatory compliance controls, reducing compliance risk for regional online betting operations.",
        ],
        tags: ["python", "django", "postgresql"],
    },
    {
        slug: "i2s",
        position: "Software Engineer",
        company: "i2s",
        companyLogo: "/icons/logo-i2s.png",
        start: "Jul 2017",
        end: "Jan 2021",
        duration: "3 years 7 months",
        location: "Athens",
        jobType: "Full-time",
        description: "",
        responsibilities: [
            "Refactored two projects from a monolithic architecture to a RESTful architecture.",
            "Led the engineering effort to improve application performance in preparation for the merger of three major customers (C#, EntityFramework, SQL).",
            "Modernized web interfaces by migrating from AngularJS to Angular and TypeScript, implementing best practices for responsiveness and accessibility.",
            "Led the engineering effort for developing an IoT data collection and processing platform for aquaculture devices using .NET, Flask, and Angular.",
            "Developed feed consumption prediction models using encoder-decoder neural networks with TensorFlow.",
            "Improved software development practices by introducing a ticketing system (GitLab), introducing git for version control, and creating operations documentation.",
        ],
        tags: ["csharp", "entity-framework", "typescript", "angular", "postgresql"],
    },
]

export function useExperience(): Experience[] {
    return Experiences
}