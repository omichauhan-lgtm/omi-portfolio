export interface ExperienceItem {
    role: string
    company: string
    badge?: string
    period: string
    location: string
    details: string[]
}

export interface EducationItem {
    institution: string
    degree: string
    year: string
    details: string
}

export interface SkillGroup {
    category: string
    items: string[]
}

export const profile = {
    name: "Omii Chauhan",
    headline: "Software & AI Systems Engineer",
    subheadline:
        "Shipping async backend infrastructure, multi-agent AI workflows, and containerized benchmarks that stump frontier LLMs. Core contributor to ADEN (YC) & LangGraph.",
    availability: "Open to SDE, Backend & AI Engineering roles",
    contact: {
        email: "omiichauhan.work@gmail.com",
        studentEmail: "oc23mmb0a31@student.nitw.ac.in",
        phone: "+91-9770845401",
        linkedin: "https://www.linkedin.com/in/omii-chauhan/",
        github: "https://github.com/omichauhan-lgtm",
        location: "Warangal / Hyderabad, India (Remote-ready)"
    },
    highlights: [
        { label: "ADEN (Y Combinator)", value: "Core Framework Contributor" },
        { label: "LangGraph", value: "Authored PRs #8357 & #8361" },
        { label: "Handshake AI", value: "Stumping Frontier LLMs (Docker)" },
        { label: "Awesome Quant", value: "Listed Python Library" }
    ],
    bio: {
        intro:
            "I engineer reliable backend systems, distributed AI agent infrastructure, and quantitative pipelines. My work spans upstream open-source contributions in Python asyncio runtimes, containerized scientific AI evaluation benchmarks, and production FastAPI services.",
        education:
            "B.Tech at National Institute of Technology (NIT), Warangal (2023 – 2027)."
    },
    experience: [
        {
            role: "AI Evaluation Specialist",
            company: "Handshake AI",
            badge: "Current",
            period: "Jul 2026 – Present",
            location: "Remote",
            details: [
                "Authored containerized, offline (Docker) scientific AI evaluation benchmarks across applied mathematics and medicine, complete with reference oracle solutions and automated pytest verifiers validated via oracle/nop harness checks to expose frontier LLM reasoning failures.",
                "Benchmarked and red-teamed frontier LLM outputs across multi-turn reasoning, coding, and mathematical tasks to catch subtle hallucinations, verify factual accuracy, and strengthen RLHF alignment pipelines."
            ]
        },
        {
            role: "Open Source Contributor",
            company: "LangGraph (langchain-ai)",
            badge: "Upstream OSS",
            period: "Apr 2026 – Jul 2026",
            location: "Remote",
            details: [
                "Patched a critical event-loop freezing bug in ToolNode.ainvoke() caused by silent SSE read timeouts in MCP clients by engineering a configurable asyncio.wait_for timeout wrapper and standardized ToolMessage error propagation (PR #8357).",
                "Resolved state-channel compilation in binop.py and _fields.py so Pydantic field defaults and default_factory values are preserved alongside annotated reducer functions (Issue #5225, PR #8361)."
            ]
        },
        {
            role: "Core Framework Contributor",
            company: "ADEN (Y Combinator)",
            badge: "YC-Backed OSS",
            period: "Feb 2026 – Jun 2026",
            location: "Remote",
            details: [
                "Engineered per-key asyncio.Lock synchronization to resolve a critical TOCTOU race condition in agent checkpointing and added schema-validation corruption tests with quarantine isolation.",
                "Refactored legacy synchronous tool integrations (Exa, Apollo) to native async execution via httpx.AsyncClient, eliminating event-loop starvation.",
                "Patched directory traversal vulnerabilities across 13 routing endpoints, built a DNSSEC validation pipeline enforcing Authenticated Data (AD) verification, and implemented the Neutrosophic Scoring Module (RFC #7179)."
            ]
        },
        {
            role: "Data Analyst Intern",
            company: "Rajputana Vehicles Private Limited",
            period: "May 2025 – Jun 2025",
            location: "Madhya Pradesh, India",
            details: [
                "Built automated Python (Pandas) ETL pipelines to process raw business data, eliminating 10+ hours/week of manual reporting.",
                "Architected K-Means customer segmentation models on 50k+ transaction records, improving campaign targeting precision by 15%, and designed Power BI EV metrics dashboards."
            ]
        }
    ] as ExperienceItem[],
    education: [
        {
            institution: "National Institute of Technology, Warangal",
            degree: "B.Tech in Metallurgy and Materials Science",
            year: "Aug 2023 – May 2027",
            details: "Warangal, India"
        },
        {
            institution: "Telangana State Board of Intermediate Education",
            degree: "Class XII (Higher Secondary)",
            year: "Jun 2020 – May 2022",
            details: "Hyderabad, India · 96%"
        }
    ] as EducationItem[],
    skillGroups: [
        {
            category: "Languages",
            items: ["Python (asyncio)", "Rust", "SQL", "C++", "TypeScript", "JavaScript"]
        },
        {
            category: "Backend & Infrastructure",
            items: ["FastAPI", "Docker", "Redis", "PostgreSQL", "REST APIs", "MCP", "Linux", "Git", "CI/CD"]
        },
        {
            category: "AI / ML & Quant",
            items: ["LangGraph", "Scikit-learn", "XGBoost", "SciPy", "Pandas", "NumPy", "Snowflake", "dbt"]
        },
        {
            category: "Frontend & Cloud",
            items: ["React", "Next.js", "Zustand", "React Flow", "Tailwind CSS", "Vercel"]
        }
    ] as SkillGroup[],
    leadership: [
        {
            role: "Head of PR & Sponsorship",
            org: "Technozion & Springspree — NIT Warangal",
            desc: "Led a team of 50+ students managing corporate sponsorships, outreach, and external partnerships for South India's flagship technical and cultural festivals."
        }
    ],
    certifications: [
        { name: "SQL (Advanced)", issuer: "HackerRank", date: "Dec 2025" },
        { name: "Quantitative Research Simulation", issuer: "J.P. Morgan (Forage)", date: "2025" },
        { name: "Software Engineering Simulation", issuer: "Electronic Arts (Forage)", date: "2025" }
    ]
}
