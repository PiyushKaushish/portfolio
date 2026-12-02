// All the words on the site live in this one file.
// Edit here and every section updates. Nothing else needs to change.

export const site = {
  name: "Piyush",
  fullName: "Piyush Kaushish",
  handle: "piyush",
  logo: { base: "piyush", ext: ".go" },
  role: "Backend Engineer",
  roleLine: ["Backend Developer @ IDFC FIRST Bank", "Python", "Go", "APIs"],
  location: "Chennai",
  timezone: "Asia/Kolkata",
  tagline: "I build the services your requests travel through.",
  email: "piyushkaushish7@gmail.com",
  links: {
    github: { url: "https://github.com/PiyushKaushish", label: "PiyushKaushish" },
    linkedin: { url: "https://linkedin.com/in/piyushkaushish", label: "/in/piyushkaushish" },
    resume: "/resume.pdf",
  },
  marquee: ["Python", "Go", "Java", "REST APIs", "Microservices", "LangGraph", "PostgreSQL", "AWS"],

  boot: [
    { k: "go", v: "go1.22 runtime loaded", s: "ok" },
    { k: "py", v: "python3 · 12 venvs, 0 conflicts", s: "ok" },
    { k: "api", v: "consent-service listening :8080", s: "ok" },
    { k: "db", v: "postgres · mongo · redis", s: "ok" },
    { k: "llm", v: "IDFC Coder warming up", s: "ok", tone: "green" },
    { k: "net", v: "github · linkedin · email", s: "up", tone: "green" },
    { k: "boot", v: "handing over to visitor@prod", s: "", tone: "orange" },
  ],

  terminal: {
    intro: [
      { t: "$ curl -s https://piyush.dev/health", tone: "ink" },
      { t: '{ "status": "ok", "uptime": "99.98%", "coffee": "sufficient" }', tone: "mute" },
      { t: "✓ consent-service: healthy · p95 41ms", tone: "green" },
      { t: "✓ 10,000+ consent requests handled today", tone: "green" },
      { t: "type 'help', press Ctrl+K, or click a bot.", tone: "orange" },
    ],
    chips: ["help", "whoami", "curl /consents", "ls projects", "hire", "matrix", "sudo rm -rf /"],
  },

  stats: [
    { value: "10,000+", label: "consent requests a day through my integrations", color: "green" },
    { value: "35%", label: "less end-to-end processing time", color: "blue" },
    { value: "25%", label: "fewer failed consent requests", color: "purple" },
    { value: "+18%", label: "3D pose accuracy in my published research", color: "orange" },
  ],

  commits: [
    {
      hash: "c0nsen7",
      tag: "HEAD → main",
      title: "Application Engineer @ IDFC FIRST Bank",
      when: "Jul 2025 – present",
      where: "Chennai",
      summary: "Consent platform for the RBI Account Aggregator system, plus an AI assistant for engineers.",
      open: true,
      hunks: [
        {
          name: "account aggregator integrations",
          lines: [
            "Built the integrations with the Anumati and Sahamati APIs",
            "They now carry 10,000+ consent requests every day, inside RBI rules",
          ],
        },
        {
          name: "services & performance",
          lines: [
            "Wrote Python and Go microservices that automate the consent workflow",
            "Cut end-to-end processing time by 35%",
          ],
        },
        {
          name: "reliability",
          lines: [
            "Reworked data flow between systems and how failures are retried",
            "25% fewer consent requests fail",
          ],
        },
        {
          name: "AI tooling",
          lines: [
            "Building IDFC Coder with LangChain, LangGraph and RAG",
            "Engineers ask about code and infrastructure in plain English",
          ],
        },
      ],
      tags: ["Python", "Go", "Microservices", "REST", "LangGraph", "RAG"],
    },
    {
      hash: "1c1c1p0",
      tag: "tag: intern",
      title: "Software Development Intern @ ICICI Prudential AMC",
      when: "Jun 2024 – Jul 2024",
      where: "Bengaluru",
      summary: "Connected internal systems to Zoho CRM and automated testing.",
      open: false,
      hunks: [
        {
          name: "integrations",
          lines: ["Built REST API integrations that keep internal systems and Zoho CRM in sync both ways"],
        },
        {
          name: "testing & visibility",
          lines: ["Set up Selenium regression tests and analytics dashboards"],
        },
      ],
      tags: ["REST", "Zoho CRM", "Selenium"],
    },
  ],

  education: {
    school: "PES University, Bengaluru",
    degree: "B.Tech, Computer Science",
    when: "2021 – 2025",
    score: "CGPA 8.7",
  },
  research: {
    venue: "ICSIP 2025",
    title: "3D Human Pose Reconstruction",
    text: "YOLOv8 + graph neural networks (GCN, GIN), real-time, +18% over a GCN-only baseline.",
  },

  projects: [
    {
      name: "chronos",
      title: "Chronos — job scheduler",
      lang: "Go",
      text: "Distributed scheduler for one-time and cron jobs. Worker pool, retries, run history, JWT auth, PostgreSQL.",
      tags: ["Go", "Gin", "PostgreSQL", "Docker"],
      href: "https://github.com/PiyushKaushish/Chronos",
    },
    {
      name: "pose-3d",
      title: "3D Human Pose Reconstruction",
      lang: "Python",
      text: "Published at ICSIP 2025. YOLOv8 finds joints in 2D, GCN + residual GIN rebuild them in 3D.",
      tags: ["PyTorch", "YOLOv8", "GNN"],
    },
    {
      name: "idfc-coder",
      title: "IDFC Coder",
      lang: "Python",
      text: "AI assistant for engineers at the bank, built with LangChain, LangGraph and RAG.",
      tags: ["LangGraph", "RAG", "LLMs"],
    },
    {
      name: "stock-market",
      title: "Stock market prediction",
      lang: "Python",
      text: "Monte Carlo simulation, KNN regression and news sentiment, with a buy/sell signal dashboard. 85%+ accuracy.",
      tags: ["Flask", "Monte Carlo", "NLP"],
      href: "https://github.com/PiyushKaushish/Stock-Market-Analysis",
    },
    {
      name: "spam-alert",
      title: "Spam alert system",
      lang: "Python",
      text: "Ensemble models for email and SMS spam. 95% accuracy, +20% precision from retraining on flagged messages.",
      tags: ["Flask", "MongoDB", "Ensemble ML"],
      href: "https://github.com/PiyushKaushish/Spam-alert",
    },
    {
      name: "lms",
      title: "Library management (LLD)",
      lang: "Java",
      text: "Low-level design built bottom-up with SOLID, KISS and DRY.",
      tags: ["Java", "LLD", "OOP"],
      href: "https://github.com/PiyushKaushish/PiyushLMS",
    },
  ],

  // Periodic table. group decides the colour and column.
  stackGroups: [
    { id: "lang", label: "Languages", color: "green" },
    { id: "backend", label: "Backend", color: "blue" },
    { id: "data", label: "Data", color: "orange" },
    { id: "ai", label: "AI & ML", color: "purple" },
    { id: "ops", label: "Cloud & Ops", color: "yellow" },
    { id: "test", label: "Testing", color: "red" },
  ],
  stack: [
    { sym: "Py", name: "Python", group: "lang", used: "Consent services at IDFC, IDFC Coder, every ML project." },
    { sym: "Go", name: "Go", group: "lang", used: "Consent workflow services at IDFC and the Chronos scheduler." },
    { sym: "Jv", name: "Java", group: "lang", used: "Spring Boot services and low-level design work." },
    { sym: "Sq", name: "SQL", group: "lang", used: "PostgreSQL schemas and query tuning." },
    { sym: "Fl", name: "Flask", group: "backend", used: "Stock prediction and spam alert backends." },
    { sym: "Sb", name: "Spring Boot", group: "backend", used: "Java REST services." },
    { sym: "Rs", name: "REST APIs", group: "backend", used: "Anumati, Sahamati and Zoho CRM integrations." },
    { sym: "Ms", name: "Microservices", group: "backend", used: "The consent platform at IDFC." },
    { sym: "Jw", name: "OAuth / JWT", group: "backend", used: "Auth in Chronos and bank integrations." },
    { sym: "Pg", name: "PostgreSQL", group: "data", used: "Chronos job store and run history." },
    { sym: "Mg", name: "MongoDB", group: "data", used: "Spam alert system storage." },
    { sym: "Rd", name: "Redis", group: "data", used: "Caching and fast lookups." },
    { sym: "Sp", name: "Apache Spark", group: "data", used: "ETL and data processing pipelines." },
    { sym: "Lg", name: "LangGraph", group: "ai", used: "Agent flows in IDFC Coder." },
    { sym: "Rg", name: "RAG", group: "ai", used: "Retrieval over internal docs in IDFC Coder." },
    { sym: "Pt", name: "PyTorch", group: "ai", used: "GCN and GIN models for 3D pose research." },
    { sym: "Aw", name: "AWS", group: "ops", used: "EC2, S3, Lambda and Athena." },
    { sym: "Dk", name: "Docker", group: "ops", used: "Chronos and service containers." },
    { sym: "Jk", name: "Jenkins", group: "ops", used: "CI/CD pipelines." },
    { sym: "Gf", name: "Grafana", group: "ops", used: "Service monitoring and alerts." },
    { sym: "Se", name: "Selenium", group: "test", used: "Regression suite at ICICI Prudential." },
    { sym: "Pm", name: "Postman", group: "test", used: "API testing for every integration." },
  ],

  contact: {
    title: "Let's build something that never drops a request.",
    status: "Backend Engineer",
    base: "Chennai, IN",
  },
} as const;

export type Site = typeof site;
export type Tone = "green" | "blue" | "purple" | "orange" | "yellow" | "red" | "ink" | "mute";
