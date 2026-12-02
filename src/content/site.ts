// All the words on the site live in this one file.
// Edit here and every section updates. Nothing else needs to change.

export const site = {
  name: "Piyush Kaushish",
  shortName: "Piyush",
  role: "Backend Developer",
  company: "IDFC FIRST Bank",
  location: "Chennai, India",
  email: "piyushkaushish7@gmail.com",
  links: {
    github: "https://github.com/PiyushKaushish",
    linkedin: "https://linkedin.com/in/piyushkaushish",
    resume: "/resume.pdf",
  },
  status: "Open to backend and platform roles",

  hero: {
    title: "Backend engineer for banking APIs that can't drop a request.",
    intro:
      "I'm Piyush. I build Python and Go microservices at IDFC FIRST Bank, where my services carry customer consent through India's Account Aggregator network.",
    facts: [
      { value: "10,000+", label: "consent requests a day" },
      { value: "35%", label: "faster processing" },
      { value: "25%", label: "fewer failed consents" },
    ],
  },

  // The trace panel in the hero. Service names and timings are illustrative.
  trace: {
    method: "POST",
    path: "/v2/consents",
    request: `{
  "customer": "cust_8f21",
  "purpose": "loan-underwriting",
  "fiTypes": ["DEPOSIT", "TERM_DEPOSIT"],
  "range": { "from": "2025-04", "to": "2026-03" }
}`,
    spans: [
      { name: "api-gateway", lang: "", start: 0, ms: 182, depth: 0 },
      { name: "consent-service", lang: "go", start: 6, ms: 168, depth: 1 },
      { name: "validate-request", lang: "go", start: 9, ms: 14, depth: 2 },
      { name: "consent-orchestrator", lang: "python", start: 26, ms: 120, depth: 2 },
      { name: "aa-network · sahamati", lang: "", start: 34, ms: 92, depth: 3 },
      { name: "store-consent", lang: "", start: 150, ms: 16, depth: 2 },
    ],
  },

  experience: [
    {
      role: "Application Engineer",
      company: "IDFC FIRST Bank",
      period: "Jul 2025 – Present",
      place: "Chennai, India",
      current: true,
      summary:
        "I work on the bank's consent platform for the RBI-regulated Account Aggregator system, and on an internal AI assistant for engineers.",
      points: [
        "Built the integrations with the Anumati and Sahamati APIs. They now handle more than 10,000 consent requests every day.",
        "Wrote Python and Go microservices that automate the consent workflow, cutting end-to-end processing time by 35%.",
        "Reworked how data moves between systems and how failures are retried, so 25% fewer consent requests fail.",
        "Building IDFC Coder, an AI assistant made with LangChain, LangGraph and RAG that answers engineers' questions about code and infrastructure.",
      ],
      tags: ["Python", "Go", "Microservices", "REST APIs", "LangGraph"],
    },
    {
      role: "Software Development Intern",
      company: "ICICI Prudential Mutual Fund",
      period: "Jun 2024 – Jul 2024",
      place: "Bengaluru, India",
      current: false,
      summary: "I connected internal systems to Zoho CRM and automated the team's testing.",
      points: [
        "Built REST API integrations that keep data in sync both ways between internal systems and Zoho CRM.",
        "Set up Selenium regression tests and analytics dashboards, so QA runs faster and problems show up sooner.",
      ],
      tags: ["REST APIs", "Zoho CRM", "Selenium"],
    },
  ],

  projects: {
    featured: {
      title: "3D Human Pose Reconstruction",
      badge: "Published at ICSIP 2025",
      metric: "+18%",
      metricLabel: "accuracy over a GCN-only baseline",
      text:
        "Turns ordinary video into 3D body poses in real time. YOLOv8 finds the joints in 2D, then graph neural networks (GCN and GIN) rebuild the pose in 3D. It holds up on unseen motion in the MPI-INF-3DHP benchmark.",
      tags: ["PyTorch", "YOLOv8", "GCN", "GIN"],
    },
    items: [
      {
        id: "chronos",
        title: "Chronos",
        metric: "Go",
        metricLabel: "distributed job scheduler",
        text:
          "Runs one-time and cron jobs with a worker pool, automatic retries and full run history. REST API in Gin, JWT auth, PostgreSQL storage, Docker setup.",
        tags: ["Go", "Gin", "PostgreSQL", "JWT", "Docker"],
        href: "https://github.com/PiyushKaushish/Chronos",
      },
      {
        id: "coder",
        title: "IDFC Coder",
        metric: "In progress",
        metricLabel: "AI assistant for engineers",
        text:
          "Engineers ask questions in plain English and get answers about code, services and infrastructure, backed by retrieval over internal docs.",
        tags: ["LangChain", "LangGraph", "RAG"],
      },
      {
        id: "stocks",
        title: "Stock Market Prediction",
        metric: "85%+",
        metricLabel: "forecast accuracy",
        text:
          "Mixes Monte Carlo simulation, KNN regression and news sentiment to forecast prices, with a dashboard of buy and sell signals.",
        tags: ["Python", "Flask", "Monte Carlo", "NLP"],
        href: "https://github.com/PiyushKaushish/Stock-Market-Analysis",
      },
      {
        id: "spam",
        title: "Spam Alert System",
        metric: "95%",
        metricLabel: "detection accuracy",
        text:
          "Ensemble models that catch spam in email and SMS. Retraining on flagged messages raised precision by 20%.",
        tags: ["Python", "Flask", "MongoDB", "Ensemble ML"],
        href: "https://github.com/PiyushKaushish/Spam-alert",
      },
    ],
    more: [
      {
        title: "Library Management System",
        text: "Low-level design in Java, built bottom-up with SOLID, KISS and DRY.",
        lang: "Java",
        href: "https://github.com/PiyushKaushish/PiyushLMS",
      },
      {
        title: "Parking Lot Design",
        text: "Object-oriented parking lot system in Java with Gradle.",
        lang: "Java",
        href: "https://github.com/PiyushKaushish/PiyushParkingLot",
      },
      {
        title: "Remote Desktop Control",
        text: "A virtual touchpad and keyboard over sockets, in Python.",
        lang: "Python",
        href: "https://github.com/PiyushKaushish/Remote-Desktop-Control",
      },
    ],
  },

  stack: [
    { group: "Languages", items: ["Python", "Go", "Java", "C++", "JavaScript", "SQL"] },
    { group: "Backend", items: ["Flask", "Spring Boot", "Node.js", "REST", "Microservices", "OAuth 2.0", "JWT"] },
    { group: "AI and ML", items: ["LangChain", "LangGraph", "RAG", "PyTorch", "scikit-learn", "YOLOv8"] },
    { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "DynamoDB", "Apache Spark", "ETL"] },
    { group: "Cloud and ops", items: ["AWS", "Docker", "Jenkins", "Git", "Linux", "Grafana"] },
    { group: "Testing", items: ["Selenium", "Postman", "Regression testing"] },
  ],

  education: {
    degree: "B.Tech in Computer Science Engineering",
    school: "PES University, Bengaluru",
    period: "2021 – 2025",
    score: "8.7",
    scoreLabel: "CGPA out of 10",
  },

  contact: {
    title: "Let's build something reliable.",
    text: "Hiring for backend, platform or AI engineering? Or want to talk about APIs and distributed systems? Write to me.",
  },
} as const;

export type Site = typeof site;
