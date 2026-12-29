export type ProjectCategory = 'All' | 'AI & Agents' | 'Backend & Quant' | 'Full-Stack & Data'

export interface Project {
    id: number
    title: string
    subtitle: string
    description: string
    highlight?: string
    category: Exclude<ProjectCategory, 'All'>
    tech: string[]
    image: string
    github: string
    demo?: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Quantitative Finance Tools",
        subtitle: "Portfolio Optimization & Tail-Risk Engine",
        highlight: "Featured in Awesome Quant",
        description:
            "Production-grade, type-hinted Python library implementing Mean-Variance Optimization (Sharpe Ratio maximization via SciPy SLSQP), parametric Value at Risk (VaR), and Conditional VaR (Expected Shortfall) with automated pytest invariants.",
        category: "Backend & Quant",
        tech: ["Python", "SciPy", "NumPy", "Pandas", "pytest"],
        image: `${import.meta.env.BASE_URL}assets/quantitative_finance_thumbnail.png`,
        github: "https://github.com/omichauhan-lgtm/quantitative-finance-tools"
    },
    {
        id: 2,
        title: "OMI Gateway",
        subtitle: "Sovereign Multi-Provider AI Router",
        highlight: "BYOK + Chaos & Red-Team Harness",
        description:
            "Low-latency FastAPI routing gateway abstracting OpenAI, Anthropic, DeepSeek, Gemini, and Sarvam AI with BYOK overrides, dynamic provider fallback, deterministic mock testing, shadow evaluation, and CI governance gates.",
        category: "AI & Agents",
        tech: ["Python", "FastAPI", "Redis", "Docker", "LLM Routing"],
        image: `${import.meta.env.BASE_URL}assets/omi_gateway_thumbnail.png`,
        github: "https://github.com/omichauhan-lgtm/omi-gateway"
    },
    {
        id: 3,
        title: "AI Multi-Strategy Fund Platform",
        subtitle: "Autonomous 5-Agent Research & Allocation Pipeline",
        description:
            "Asynchronous multi-agent investment simulation orchestrating Data Ingestion, Strategy Research, Backtesting, Hierarchical Risk-Parity Portfolio Construction, and Execution Planning via LangGraph, Redis queues, and Next.js.",
        category: "AI & Agents",
        tech: ["LangGraph", "Python", "Redis", "FastAPI", "Next.js"],
        image: `${import.meta.env.BASE_URL}assets/hedge_fund_thumb.png`,
        github: "https://github.com/omichauhan-lgtm/ai-hedge-fund-platform"
    },
    {
        id: 4,
        title: "Visual Workflow Builder",
        subtitle: "Node-Based DAG Editor & Cycle Validation API",
        highlight: "Live Demo",
        description:
            "Full-stack node pipeline editor featuring a FastAPI backend running Kahn's Algorithm (O(V+E) topological sort) for real-time DAG cycle detection, extensible BaseNode abstractions (-40% UI boilerplate), and regex variable handle parsing.",
        category: "Full-Stack & Data",
        tech: ["React", "TypeScript", "React Flow", "Zustand", "FastAPI"],
        image: `${import.meta.env.BASE_URL}assets/workflow_builder_thumb.png`,
        github: "https://github.com/omichauhan-lgtm/vectorshift-assessment",
        demo: "https://frontend-tau-gules-tjmhfwi1bj.vercel.app"
    },
    {
        id: 5,
        title: "FinTech Credit Risk Engine",
        subtitle: "Calibrated ML & Async Batch Scoring",
        highlight: "10k+ Loans in <5s",
        description:
            "Containerized Docker + FastAPI batch scoring engine computing Exposure at Default (EAD) and Loss Given Default (LGD) asynchronously, powered by a probability-calibrated Random Forest & XGBoost ensemble.",
        category: "Backend & Quant",
        tech: ["Python", "XGBoost", "Scikit-learn", "FastAPI", "Docker"],
        image: `${import.meta.env.BASE_URL}assets/credit_risk_dashboard_ui.png`,
        github: "https://github.com/omichauhan-lgtm/credit-risk-saas",
        demo: "https://credit-risk-saas.streamlit.app"
    },
    {
        id: 6,
        title: "End-to-End Analytics Engineering",
        subtitle: "Modern Data Stack on Snowflake & dbt",
        highlight: "1M+ Records · 100% Test Coverage",
        description:
            "Transformed 1M+ sales records through staging, intermediate, and dimensional dbt models on Snowflake with automated CI/CD schema enforcement and constraint validation.",
        category: "Full-Stack & Data",
        tech: ["SQL", "dbt", "Snowflake", "CI/CD", "Data Modeling"],
        image: `${import.meta.env.BASE_URL}assets/analytics_architecture.png`,
        github: "https://github.com/omichauhan-lgtm/advanced-analytics-engineering"
    }
]
