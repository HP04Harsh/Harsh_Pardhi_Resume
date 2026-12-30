export const profile = {
  firstName: "Harsh",
  lastName: "Pardhi",
  role: "Applied AI Engineer",
  tagline:
    "Software Engineer building grounded AI assistants, RAG pipelines, and guardrailed cloud automation on Microsoft Azure.",
  location: "Chennai, India",
  email: "harshpardhi477@gmail.com",
  phone: "+91 95296 67349",
  phoneHref: "tel:+919529667349",
  website: "harsh-pardhi.vercel.app",
  websiteHref: "https://harsh-pardhi.vercel.app",
  github: "github.com/HP04Harsh",
  githubHref: "https://github.com/HP04Harsh",
  linkedin: "linkedin.com/in/harsh-pardhi",
  linkedinHref: "https://www.linkedin.com/in/harsh-pardhi",
  availability: "Open to Remote (US/EU Overlap) · Bengaluru · Hyderabad · Pune · Chennai",
  currentRole: "Software Engineer @ Hexaware Technologies Ltd.",
  experienceYears: "2+ years",
  resumeFile: "/Harsh-Pardhi-Applied-AI-Engineer.pdf",
  resumeDownloadName: "Harsh-Pardhi-Applied-AI-Engineer.pdf",
  coverLetterFile: "/Harsh-Pardhi-Cover-Letter.pdf",
  coverLetterDownloadName: "Harsh-Pardhi-Cover-Letter.pdf",
};

export const nav = [
  { id: "home", label: "Overview", index: "01" },
  { id: "about", label: "Profile", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "skills", label: "Stack", index: "05" },
  { id: "certs", label: "Certifications", index: "06" },
  { id: "education", label: "Education", index: "07" },
  { id: "building", label: "Documents", index: "08" },
  { id: "contact", label: "Contact", index: "09" },
];

export const stats = [
  {
    value: "60–70%",
    label: "Faster resolution",
    note: "grounded Copilot Studio assistants",
  },
  {
    value: "30–40%",
    label: "Less reporting effort",
    note: "automated executive WSR reporting",
  },
  {
    value: "40+",
    label: "Projects tracked",
    note: "onboarding platform & 3 live dashboards",
  },
  {
    value: "5,000+",
    label: "Users migrated",
    note: "automated pre/post-validation cutovers",
  },
];

export const quickFacts = [
  { k: "Location", v: "Chennai, India" },
  { k: "Role", v: "Software Engineer · Hexaware Technologies Ltd." },
  { k: "Experience", v: "2+ years" },
  { k: "Focus", v: "Applied AI · RAG · Guardrails · Azure" },
  { k: "Certifications", v: "AZ-104 · AZ-900" },
  { k: "Open to", v: "Global Remote · Bengaluru · Hyderabad · Pune · Chennai" },
];

export interface SkillGroup {
  id: "backend" | "ai" | "llmops" | "cloud";
  title: string;
  blurb: string;
  tags: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Languages & Backend",
    blurb: "Production APIs, async workers, data stores, and automation scripting.",
    tags: [
      "Python (Asyncio, Pydantic)",
      "FastAPI",
      "REST APIs",
      "SQL",
      "PostgreSQL (pgvector)",
      "MongoDB",
      "Redis",
      "PowerShell",
    ],
  },
  {
    id: "ai",
    title: "AI, Agents & RAG",
    blurb: "Grounded retrieval, agent orchestration, tool protocols, and safety gates.",
    tags: [
      "Azure OpenAI",
      "OpenAI",
      "Groq",
      "LangGraph",
      "LangChain",
      "Model Context Protocol (MCP)",
      "Hybrid Search",
      "Reranking",
      "Qdrant",
      "Guardrails (LlamaFirewall)",
    ],
  },
  {
    id: "llmops",
    title: "Evaluation & LLMOps",
    blurb: "Automated quality checks, tracing, telemetry, and test suites.",
    tags: [
      "RAGAS",
      "DeepEval",
      "Promptfoo",
      "LangSmith",
      "OpenTelemetry",
      "Pytest",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    blurb: "Azure infrastructure as code, containers, Kubernetes, and CI/CD.",
    tags: [
      "Microsoft Azure (AZ-104 Certified)",
      "Docker",
      "Kubernetes (AKS)",
      "Terraform",
      "GitHub Actions",
      "Azure DevOps",
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  status: string;
  points: { title: string; detail: string }[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Hexaware Technologies Ltd.",
    period: "Jul 2024 – Present",
    location: "Chennai, India",
    status: "Current",
    points: [
      {
        title: "Production AI Assistants",
        detail:
          "Architected and deployed 2 grounded enterprise AI assistants (Microsoft Copilot Studio) over approved runbooks with intent routing and fallback guardrails, reducing troubleshooting resolution time by 60–70% and weekly reporting effort by 30–40%.",
      },
      {
        title: "Storage Analytics & Risk Assessment",
        detail:
          "Built automated PowerShell and REST API pipelines alongside Data Dynamics StorageX across 10TB+ on 2 NetApp ONTAP clusters, uncovering orphaned data and ACL security risks across 9 analytical reports.",
      },
      {
        title: "Cloud Migration Automation",
        detail:
          "Automated pre-migration and post-migration validation workflows using PowerShell, SharePoint APIs, and ShareGate for 5,000+ users, ensuring zero-data-loss cutovers.",
      },
      {
        title: "Enterprise Workflow Platform",
        detail:
          "Engineered 15–20+ event-driven automation pipelines (Power Automate, Power Apps, Power BI) with automated milestone alerts and 3 live dashboards tracking 40+ transformation projects.",
      },
    ],
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  status: string;
  icon: "shield" | "stack" | "spark" | "cloud";
  category: "AI & RAG" | "Guardrails & FinOps" | "Cloud & Infra";
  stack: string[];
  summary: string;
  points: string[];
  repoHref: string;
  demoHref?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "01",
    name: "GuardWrap (@shield)",
    status: "Flagship · Open-Source LLM Guardrails",
    icon: "shield",
    category: "Guardrails & FinOps",
    stack: ["Python", "Redis", "Qdrant", "Docker", "Guardrails"],
    summary:
      "Lightweight 1-line @shield Python decorator adding pre-LLM secret redaction, semantic caching, automatic provider fallbacks, and hard dollar-budget kill switches with a live telemetry dashboard.",
    points: [
      "Redacts credit cards, API keys, passwords, emails, and phone numbers before prompts leave your app so zero raw secrets reach external LLM APIs.",
      "Pluggable semantic cache (Redis, Qdrant, or local) returns matched answers instantly, paired with automatic fallback routing and hard budget_usd kill switches (BudgetExceededException).",
      "MIT-licensed with zero core dependencies, built-in token pricing across OpenAI, Groq, Anthropic, and Gemini, Docker Compose setup, and a real-time audit-log dashboard.",
    ],
    repoHref: "https://github.com/HP04Harsh/guardwrap-shield",
  },
  {
    id: "02",
    name: "Async Document RAG API",
    status: "Open-Source · Non-Blocking RAG",
    icon: "stack",
    category: "AI & RAG",
    stack: ["Python", "FastAPI", "Qdrant", "Redis", "Groq", "LangChain", "Docker"],
    summary:
      "Asynchronous PDF question-answering API and CLI powered by FastAPI, Redis Queue (RQ) background workers, Qdrant vector storage, and Groq-hosted LLMs.",
    points: [
      "Splits PDFs into overlapping 1,000-character chunks (500 overlap), generates dense embeddings with sentence-transformers/all-MiniLM-L6-v2, and indexes vectors in Qdrant.",
      "Decouples LLM inference from HTTP requests via /chat and /job-status endpoints backed by Redis Queue workers for non-blocking background query processing.",
      "Ships with Docker Compose for local Qdrant orchestration and an interactive CLI loop for grounded document question answering.",
    ],
    repoHref: "https://github.com/HP04Harsh/qdrant-groq-rag-api",
  },
  {
    id: "03",
    name: "Smart Search & Multimodal Analyzer",
    status: "Live Demo · Documents & Vision",
    icon: "spark",
    category: "AI & RAG",
    stack: ["Python", "JavaScript", "Vite", "Groq"],
    summary:
      "Private, browser-first Groq multimodal workspace for PDF/DOCX analysis, image understanding, and live webcam capture with zero-trust client-side BYOK credential handling.",
    points: [
      "Extracts selectable text from PDF and DOCX files directly in the browser, resizes uploaded PNG/JPEG images client-side, and supports live webcam frame capture for Groq multimodal Q&A.",
      "Uses bring-your-own-key (BYOK) validation in the browser with no shared API key stored server-side on Vercel.",
      "Persists recent conversations in local browser storage with formatted Markdown and code-block rendering.",
    ],
    repoHref: "https://github.com/HP04Harsh/Smart-Search-Analyzer",
    demoHref: "https://smart-search-analyzer.vercel.app",
  },
  {
    id: "04",
    name: "AKS Security & Observability Platform",
    status: "Azure · Terraform & OpenTelemetry",
    icon: "cloud",
    category: "Cloud & Infra",
    stack: ["Microsoft Azure", "Terraform", "Kubernetes (AKS)", "OpenTelemetry", "Grafana"],
    summary:
      "Automated Azure Kubernetes Service (AKS) infrastructure provisioned via Terraform, policy-guarded with Kyverno, and wired into an Istio and OpenTelemetry observability stack.",
    points: [
      "Provisions Azure resource groups, networking (VNet, subnet, public IP), and AKS infrastructure declaratively using Terraform.",
      "Applies Kyverno cluster policies including disallow-root-user audit checks alongside mutation and generation policy manifests.",
      "Integrates Istio service mesh telemetry with OpenTelemetry Collector, Jaeger distributed tracing, Prometheus metrics, and Grafana dashboards.",
    ],
    repoHref: "https://github.com/HP04Harsh/k8s-sec-observability",
  },
];

export const certifications = [
  {
    code: "AZ-104",
    title: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft · Earned Nov 2026",
    state: "earned" as const,
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/",
  },
  {
    code: "AZ-900",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft · Earned Mar 2025",
    state: "earned" as const,
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Mangalayatan University (Online)",
    year: "2026–2028",
    meta: null as string | null,
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Dr. Babasaheb Ambedkar Marathwada University",
    year: "2020–2023",
    meta: "CGPA 8.90/10",
  },
];

export const marqueeTools = skillGroups.flatMap((group) => group.tags);

export function skillMatchesTool(skill: string, projectTool: string): boolean {
  const normalizedSkill = skill.toLowerCase();
  const baseSkill = normalizedSkill.split("(")[0].trim();
  const normalizedTool = projectTool.toLowerCase().trim();
  return normalizedSkill === normalizedTool || baseSkill === normalizedTool;
}
