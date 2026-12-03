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
    linkedin: { url: "https://www.linkedin.com/in/piyush-kaushish-466bb0262", label: "/in/piyush-kaushish" },
    resume: "/resume.pdf",
  },
  marquee: ["Python", "Go", "Kafka", "Elasticsearch", "Airflow", "Microservices", "REST APIs", "LangGraph"],

  boot: [
    { k: "go", v: "go1.22 runtime loaded", s: "ok" },
    { k: "py", v: "python3 · 12 venvs, 0 conflicts", s: "ok" },
    { k: "api", v: "consent-service listening :8080", s: "ok" },
    { k: "db", v: "postgres · mongo · redis", s: "ok" },
    { k: "es", v: "elasticsearch · 30M docs a day", s: "ok" },
    { k: "kfk", v: "kafka consumers in sync", s: "ok" },
    { k: "llm", v: "AI assistant warming up", s: "ok", tone: "green" },
    { k: "net", v: "github · linkedin · email", s: "up", tone: "green" },
    { k: "boot", v: "handing over to visitor@prod", s: "", tone: "orange" },
  ],

  terminal: {
    intro: [
      { t: "$ ssh visitor@piyush.dev", tone: "ink" },
      { t: "connected. backend engineer @ IDFC FIRST Bank", tone: "mute" },
      { t: "✓ 10,000+ consent requests a day through my AA integrations", tone: "green" },
      { t: "✓ 30M transactions a day into Elasticsearch", tone: "green" },
      { t: "✓ FIU side of Sahamati AA interoperability: live", tone: "green" },
      { t: "type 'help', press Ctrl+K, or click a bot.", tone: "orange" },
    ],
    chips: ["help", "whoami", "curl /iop/Consent", "ls projects", "hire", "matrix", "sudo rm -rf /"],
  },

  stats: [
    { value: "10,000+", label: "consent requests a day through my integrations", color: "green" },
    { value: "30M / day", label: "transactions (3 crore) ingested into Elasticsearch daily", color: "blue" },
    { value: "35%", label: "less end-to-end consent processing time", color: "purple" },
    { value: "+18%", label: "3D pose accuracy in my published research", color: "orange" },
  ],

  commits: [
    {
      hash: "c0nsen7",
      tag: "HEAD → main",
      title: "Application Engineer @ IDFC FIRST Bank",
      when: "Jul 2025 – present",
      where: "Chennai",
      summary:
        "Consent and data platform for the RBI Account Aggregator system, data pipelines, CI/CD, and an AI assistant for engineers.",
      open: true,
      hunks: [
        {
          name: "AA interoperability · FIU side",
          lines: [
            "Implemented the FIU side of Sahamati's AA Interoperability (IOP) ecosystem",
            "The bank can now reach customers whose Account Aggregator it isn't directly connected to, through a Connected-AA",
            "Signed, end-to-end encrypted /iop requests and notifications, with failover across Connected-AAs",
          ],
        },
        {
          name: "account aggregator integrations",
          lines: [
            "Built the integrations with the Anumati and Sahamati APIs",
            "They now carry 10,000+ consent requests every day, inside RBI rules",
          ],
        },
        {
          name: "mutual fund data service",
          lines: ["Built and deployed a Go microservice that fetches users' mutual fund data from MF Central"],
        },
        {
          name: "data pipelines",
          lines: [
            "Ingest 3 crore (30M) transactions into Elasticsearch every day from Parquet files",
            "Write and run Apache Airflow DAGs every day",
            "Work closely with Kafka for event streaming between services",
          ],
        },
        {
          name: "CI/CD",
          lines: ["Wrote multiple CI/CD pipelines to build, test and deploy our services"],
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
            "Building an internal AI assistant with LangChain, LangGraph and RAG",
            "Engineers ask about code and infrastructure in plain English",
          ],
        },
      ],
      tags: ["Python", "Go", "Kafka", "Elasticsearch", "Airflow", "CI/CD", "Microservices", "LangGraph"],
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
  leadership: [
    {
      role: "Event Management Head",
      org: "WEAL",
      text: "Health club at PES University, 3rd year. Organised HealthHack, the club's hackathon.",
    },
  ],
  research: {
    venue: "ICSIP 2025",
    title: "3D Human Pose Reconstruction",
    text: "YOLOv8 + graph neural networks (GCN, GIN), real-time, +18% over a GCN-only baseline.",
  },

  projects: [
    {
      name: "aa-interop-fiu",
      work: true,
      title: "AA Interoperability — FIU side",
      lang: "Go",
      text: "Sahamati's interoperability ecosystem lets an FIU reach any Account Aggregator through a Connected-AA. I implemented the FIU side for IDFC FIRST Bank: signed, encrypted /iop calls, routing and failover. Live in production.",
      tags: ["Sahamati", "ReBIT", "Encryption", "Failover"],
      href: "https://github.com/Sahamati/Interoperability-Ecosystem/tree/develop/Tech",
    },
    {
      name: "mf-data-service",
      work: true,
      title: "Mutual fund data microservice",
      lang: "Go",
      text: "Go microservice I built and deployed that fetches users' mutual fund data from MF Central.",
      tags: ["MF Central", "Microservice", "CI/CD"],
    },
    {
      name: "chronos",
      title: "Chronos — job scheduler",
      lang: "Go",
      text: "Distributed scheduler for one-time and cron jobs. Worker pool, retries, run history, JWT auth, PostgreSQL.",
      tags: ["Gin", "PostgreSQL", "Docker"],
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
      name: "ai-assistant",
      work: true,
      title: "AI engineering assistant",
      lang: "Python",
      text: "Internal AI assistant for engineers, built with LangChain, LangGraph and RAG. Engineers ask about code and infrastructure in plain English.",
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
    { sym: "Py", name: "Python", group: "lang", used: "Consent services, Airflow DAGs, the AI assistant, ML projects." },
    { sym: "Go", name: "Go", group: "lang", used: "AA interop (FIU side), the mutual fund data service, consent services and Chronos." },
    { sym: "Jv", name: "Java", group: "lang", used: "Spring Boot services and low-level design work." },
    { sym: "Sq", name: "SQL", group: "lang", used: "PostgreSQL schemas and query tuning." },
    { sym: "Fl", name: "Flask", group: "backend", used: "Stock prediction and spam alert backends." },
    { sym: "Sb", name: "Spring Boot", group: "backend", used: "Java REST services." },
    { sym: "Rs", name: "REST APIs", group: "backend", used: "Anumati, Sahamati, MF Central and Zoho CRM integrations." },
    { sym: "Ms", name: "Microservices", group: "backend", used: "The consent platform at IDFC." },
    { sym: "Jw", name: "OAuth / JWT", group: "backend", used: "Auth in Chronos and bank integrations." },
    { sym: "Pg", name: "PostgreSQL", group: "data", used: "Chronos job store and run history." },
    { sym: "Mg", name: "MongoDB", group: "data", used: "Spam alert system storage." },
    { sym: "Rd", name: "Redis", group: "data", used: "Caching and fast lookups." },
    { sym: "Es", name: "Elasticsearch", group: "data", used: "30M transactions ingested every day from Parquet files at IDFC." },
    { sym: "Kf", name: "Kafka", group: "data", used: "Event streaming between services at IDFC." },
    { sym: "Af", name: "Airflow", group: "data", used: "Python DAGs I write and run every day at IDFC." },
    { sym: "Pq", name: "Parquet", group: "data", used: "Source files for the daily 30M-transaction Elasticsearch load." },
    { sym: "Lg", name: "LangGraph", group: "ai", used: "Agent flows in the internal AI assistant." },
    { sym: "Rg", name: "RAG", group: "ai", used: "Retrieval over internal docs in the AI assistant." },
    { sym: "Pt", name: "PyTorch", group: "ai", used: "GCN and GIN models for 3D pose research." },
    { sym: "Aw", name: "AWS", group: "ops", used: "EC2, S3, Lambda and Athena." },
    { sym: "Dk", name: "Docker", group: "ops", used: "Chronos and service containers." },
    { sym: "Ci", name: "CI/CD", group: "ops", used: "Multiple build, test and deploy pipelines at IDFC." },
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
