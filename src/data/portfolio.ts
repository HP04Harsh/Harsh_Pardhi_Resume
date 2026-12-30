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
  { k: "Role", v: "Software Engineer · Hexaware" },
  { k: "Experience", v: "2+ years" },
  { k: "Focus", v: "Applied AI · RAG · Guardrails · Azure" },
  { k: "Certs", v: "AZ-104 · AZ-900" },
  { k: "Open to", v: "Remote (US/EU) · BLR · HYD · PNQ · MAA" },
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
    blurb: "APIs, async workers, stores & scripting.",
    tags: [
      "Python",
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
    blurb: "Retrieval, agent graphs, MCP & guardrails.",
    tags: [
      "Azure OpenAI",
      "OpenAI",
      "LangGraph",
      "LangChain",
      "MCP",
      "Hybrid Search",
      "Reranking",
      "Qdrant",
      "LlamaFirewall",
      "NeMo Guardrails",
    ],
  },
  {
    id: "llmops",
    title: "Evaluation & LLMOps",
    blurb: "Automated eval gates, tracing & tests.",
    tags: ["RAGAS", "DeepEval", "Promptfoo", "LangSmith", "Pytest"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    blurb: "Azure IaC, containers, AKS & CI/CD.",
    tags: [
      "Microsoft Azure",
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
  points: { title: string; metric: string; detail: string }[];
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
        metric: "60–70% faster",
        detail:
          "Architected and deployed 2 grounded enterprise AI assistants (Microsoft Copilot Studio) over approved runbooks with intent routing and fallback guardrails, reducing troubleshooting resolution time by 60–70% and weekly reporting effort by 30–40%.",
      },
      {
        title: "Storage Analytics & Risk Assessment",
        metric: "10TB+ audited",
        detail:
          "Built automated PowerShell and REST API pipelines alongside Data Dynamics StorageX across 10TB+ on 2 NetApp ONTAP clusters, uncovering orphaned data and ACL security risks across 9 analytical reports.",
      },
      {
        title: "Cloud Migration Automation",
        metric: "5,000+ users",
        detail:
          "Automated pre-migration and post-migration validation workflows using PowerShell, SharePoint APIs, and ShareGate for 5,000+ users, ensuring zero-data-loss cutovers.",
      },
      {
        title: "Enterprise Workflow Platform",
        metric: "40+ projects",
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
  state: "shipped" | "in-progress";
  icon: "shield" | "stack" | "spark" | "cloud";
  category: "AI & RAG" | "Agents" | "Guardrails";
  stack: string[];
  proof: string;
  summary: string;
  points: string[];
  repoHref: string;
  repoLabel: string;
  demoHref?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "01",
    name: "GuardWrap (@shield)",
    status: "Shipped · Open-Source",
    state: "shipped",
    icon: "shield",
    category: "Guardrails",
    stack: ["Python", "Redis", "Qdrant", "Docker"],
    proof: "MIT · Zero core deps · Pre-LLM redaction + budget kill switch",
    summary:
      "1-line @shield Python decorator adding pre-LLM secret redaction, semantic caching, automatic provider fallbacks, and hard USD budget kill switches with a live telemetry dashboard.",
    points: [
      "Masks API keys, cards, emails, and passwords in-process before prompts leave your app.",
      "Pluggable semantic cache (Redis / Qdrant / local) + fallback routing + BudgetExceededException kill switch.",
      "MIT-licensed, zero core dependencies, built-in OpenAI/Groq/Anthropic/Gemini pricing & audit-log UI.",
    ],
    repoHref: "https://github.com/HP04Harsh/guardwrap-shield",
    repoLabel: "GitHub Repo",
  },
  {
    id: "02",
    name: "Autonomous Cloud Migration & Cutover Agent",
    status: "In Progress · Flagship",
    state: "in-progress",
    icon: "cloud",
    category: "Agents",
    stack: ["Python", "FastAPI", "LangGraph", "MCP", "MongoDB", "Docker"],
    proof: "Active build · LangGraph checkpointing + HITL approval gates",
    summary:
      "Stateful multi-agent migration engine designed to scan file shares, detect broken ACLs and duplicates, and generate idempotent batch cutover manifests with strict safety gates.",
    points: [
      "Uses LangGraph with persistent MongoDB checkpointing to resume long-running discovery and batch jobs safely.",
      "Integrates Model Context Protocol (MCP) tool servers with Microsoft Graph API for scoped read/plan actions.",
      "Enforces Human-in-the-Loop approval gates and LlamaFirewall guardrails before any production cutover step.",
    ],
    repoHref: "https://github.com/HP04Harsh",
    repoLabel: "Publishing on GitHub",
  },
  {
    id: "03",
    name: "Enterprise AI Knowledge & Hybrid RAG Platform",
    status: "In Progress · Flagship",
    state: "in-progress",
    icon: "stack",
    category: "AI & RAG",
    stack: ["Python", "FastAPI", "PostgreSQL (pgvector)", "Qdrant", "Hybrid Search", "Reranking", "RAGAS", "DeepEval", "Docker"],
    proof: "Active build · RBAC retrieval + page citations + eval CI gates",
    summary:
      "RBAC-enforced document intelligence API combining hybrid dense + keyword retrieval, cross-encoder reranking, strict page-level citations, and automated eval quality gates.",
    points: [
      "Supports PDF/DOCX ingestion with semantic chunking and hybrid search across PostgreSQL (pgvector) and Qdrant.",
      "Applies cross-encoder reranking with strict page-level source citations and prompt-injection defenses.",
      "Wires RAGAS and DeepEval checks into CI to track faithfulness and context recall on every release.",
    ],
    repoHref: "https://github.com/HP04Harsh",
    repoLabel: "Publishing on GitHub",
  },
  {
    id: "04",
    name: "AI-Powered Incident Response & SRE Assistant",
    status: "In Progress · Flagship",
    state: "in-progress",
    icon: "spark",
    category: "Agents",
    stack: ["Python", "FastAPI", "LangGraph", "OpenTelemetry", "Docker"],
    proof: "Active build · Automated RCA + human-approved remediation",
    summary:
      "Automated Root Cause Analysis (RCA) agent correlating Prometheus metrics, logs, and OpenTelemetry traces against historical runbooks to propose severity-ranked remediation plans.",
    points: [
      "Correlates Prometheus metrics, structured logs, and OpenTelemetry traces against approved operational runbooks.",
      "Uses LangGraph orchestration to triage alerts and draft severity-ranked remediation steps and postmortems.",
      "Requires explicit human approval before triggering any remediation action.",
    ],
    repoHref: "https://github.com/HP04Harsh",
    repoLabel: "Publishing on GitHub",
  },
];

export const certifications = [
  {
    code: "AZ-104",
    title: "Azure Administrator Associate",
    issuer: "Microsoft Certified · Earned Nov 2026",
    badge: "/badges/az-104.svg",
    badgeAlt: "Microsoft Certified: Azure Administrator Associate official badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/",
  },
  {
    code: "AZ-900",
    title: "Azure Fundamentals",
    issuer: "Microsoft Certified · Earned Mar 2025",
    badge: "/badges/az-900.svg",
    badgeAlt: "Microsoft Certified: Azure Fundamentals official badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Mangalayatan University (Online)",
    year: "2026–2028",
    logo: "/logos/mu-emblem.svg",
    logoAlt: "Mangalayatan University official emblem",
    meta: null as string | null,
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Dr. Babasaheb Ambedkar Marathwada University (BAMU)",
    year: "2020–2023",
    logo: "/logos/bamu-emblem.png",
    logoAlt: "Dr. Babasaheb Ambedkar Marathwada University official crest",
    meta: "CGPA 8.90/10",
  },
];

export function skillMatchesTool(skill: string, projectTool: string): boolean {
  const normalizedSkill = skill.toLowerCase().trim();
  const baseSkill = normalizedSkill.split("(")[0].trim();
  const normalizedTool = projectTool.toLowerCase().trim();
  return normalizedSkill === normalizedTool || baseSkill === normalizedTool;
}
