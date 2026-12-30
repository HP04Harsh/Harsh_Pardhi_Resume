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
  icon: "shield" | "stack" | "spark" | "cloud";
  category: "AI & RAG" | "Guardrails & FinOps" | "Cloud & Infra";
  stack: string[];
  proof: string;
  summary: string;
  points: string[];
  repoHref: string;
  demoHref?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "01",
    name: "GuardWrap (@shield)",
    status: "Flagship · Guardrails",
    icon: "shield",
    category: "Guardrails & FinOps",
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
  },
  {
    id: "02",
    name: "Async Document RAG API",
    status: "Open-Source · RAG",
    icon: "stack",
    category: "AI & RAG",
    stack: ["Python", "FastAPI", "Qdrant", "Redis", "Groq", "LangChain", "Docker"],
    proof: "FastAPI /chat + /job-status · RQ workers · all-MiniLM-L6-v2",
    summary:
      "Non-blocking PDF question-answering API and CLI powered by FastAPI, Redis Queue (RQ) background workers, Qdrant vector storage, and Groq LLMs.",
    points: [
      "Splits PDFs into 1,000-char overlapping chunks (500 overlap) with all-MiniLM-L6-v2 embeddings in Qdrant.",
      "Decouples inference via /chat and /job-status endpoints backed by Redis Queue workers.",
      "Docker Compose setup for Qdrant plus an interactive CLI loop for local grounded QA.",
    ],
    repoHref: "https://github.com/HP04Harsh/qdrant-groq-rag-api",
  },
  {
    id: "03",
    name: "Smart Search & Multimodal Analyzer",
    status: "Live Demo · Vision",
    icon: "spark",
    category: "AI & RAG",
    stack: ["Python", "JavaScript", "Vite", "Groq"],
    proof: "Live on Vercel · PDF/DOCX/webcam · Client-side BYOK",
    summary:
      "Private Groq multimodal workspace for PDF/DOCX analysis, image understanding, and live webcam capture with zero-trust client-side BYOK key handling.",
    points: [
      "Browser-side PDF/DOCX extraction, client image resizing, and live webcam capture for multimodal QA.",
      "Bring-your-own-key (BYOK) validation with no shared API key stored server-side on Vercel.",
      "Local browser session persistence with formatted Markdown and code-block rendering.",
    ],
    repoHref: "https://github.com/HP04Harsh/Smart-Search-Analyzer",
    demoHref: "https://smart-search-analyzer.vercel.app",
  },
  {
    id: "04",
    name: "AKS Security & Observability Platform",
    status: "Azure · IaC & OTel",
    icon: "cloud",
    category: "Cloud & Infra",
    stack: ["Microsoft Azure", "Terraform", "Kubernetes (AKS)", "OpenTelemetry", "Grafana"],
    proof: "Terraform + Kyverno + Istio + OTel/Jaeger/Grafana",
    summary:
      "Automated Azure Kubernetes Service (AKS) infrastructure via Terraform, policy-guarded with Kyverno, and wired into an Istio + OpenTelemetry observability stack.",
    points: [
      "Declarative Terraform provisioning for Azure VNet, subnet, public IP, and AKS resources.",
      "Kyverno policies (disallow-root-user audit, mutate, generate manifests) enforcing cluster hygiene.",
      "Istio telemetry piped to OpenTelemetry Collector, Jaeger traces, Prometheus, and Grafana.",
    ],
    repoHref: "https://github.com/HP04Harsh/k8s-sec-observability",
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
