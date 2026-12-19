import type { SkillSymbolName } from "./components/SkillSymbol";

export interface Skill {
  slug: string;
  name: string;
  symbol?: SkillSymbolName;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: Skill[];
}

// Based on the owner's skills, CV and projects. Adjacent Python/data and
// development tools are included at the owner's request for later review.
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming languages",
    skills: [
      { name: "Python", slug: "python" },
      { name: "Java", slug: "java" },
      { name: "C", slug: "c" },
      { name: "C++", slug: "cplusplus" },
      { name: "C#", slug: "csharp" },
      { name: "JavaScript", slug: "javascript" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Swift", slug: "swift" },
      { name: "Scala", slug: "scala" },
      { name: "Haskell", slug: "haskell" },
      { name: "HTML", slug: "html5" },
      { name: "CSS", slug: "css3" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & backend",
    skills: [
      { name: "React", slug: "react" },
      { name: "Django", slug: "django" },
      { name: "Node.js", slug: "nodejs" },
      { name: "Flask", slug: "flask" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "Pydantic", slug: "pydantic" },
      { name: "Streamlit", slug: "streamlit" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    skills: [
      { name: "TensorFlow", slug: "tensorflow" },
      { name: "scikit-learn", slug: "scikitlearn" },
      { name: "Machine learning", slug: "machine-learning", symbol: "brain" },
      { name: "Deep learning", slug: "deep-learning", symbol: "brain" },
      { name: "Natural language processing", slug: "nlp", symbol: "language" },
      { name: "Retrieval-augmented generation (RAG)", slug: "rag", symbol: "retrieval" },
      { name: "AI agents", slug: "ai-agents", symbol: "agents" },
      { name: "Conversational AI", slug: "conversational-ai", symbol: "language" },
      { name: "Voice agents", slug: "voice-agents", symbol: "voice" },
      { name: "Claude API", slug: "claude" },
      { name: "Structured LLM outputs", slug: "structured-outputs", symbol: "structured" },
      { name: "Search algorithms", slug: "search", symbol: "search" },
      { name: "Monte Carlo tree search (MCTS)", slug: "mcts", symbol: "tree" },
      { name: "spaCy", slug: "spacy" },
      { name: "OpenCV", slug: "opencv" },
    ],
  },
  {
    id: "data",
    label: "Data & analytics",
    skills: [
      { name: "SQL", slug: "sql", symbol: "database" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "NumPy", slug: "numpy" },
      { name: "pandas", slug: "pandas" },
      { name: "Matplotlib", slug: "matplotlib" },
      { name: "Data modelling", slug: "data-modelling", symbol: "modelling" },
      { name: "Data validation", slug: "data-validation", symbol: "validation" },
      { name: "Data visualisation", slug: "data-visualisation", symbol: "visualisation" },
      { name: "Web scraping", slug: "web-scraping", symbol: "scraping" },
      { name: "Alembic / database migrations", slug: "database-migrations", symbol: "migration" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & infrastructure",
    skills: [
      { name: "AWS EC2", slug: "aws-ec2" },
      { name: "Amazon S3", slug: "aws-s3" },
      { name: "Docker", slug: "docker" },
      { name: "Linux / Unix", slug: "linux" },
      { name: "Microsoft Azure", slug: "azure" },
      { name: "Azure Container Apps", slug: "azure-container-apps", symbol: "containers" },
      { name: "Cloud deployment", slug: "cloud-deployment", symbol: "cloud" },
    ],
  },
  {
    id: "tools",
    label: "Development tools",
    skills: [
      { name: "OpenAI Codex", slug: "codex" },
      { name: "Claude Code", slug: "claudecode" },
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "Visual Studio Code", slug: "vscode" },
      { name: "Playwright", slug: "playwright" },
      { name: "pytest", slug: "pytest" },
      { name: "Postman", slug: "postman" },
      { name: "Jupyter", slug: "jupyter" },
    ],
  },
  {
    id: "engineering",
    label: "Software engineering",
    skills: [
      { name: "Backend development", slug: "backend", symbol: "backend" },
      { name: "REST APIs", slug: "rest-apis", symbol: "api" },
      { name: "System design", slug: "system-design", symbol: "architecture" },
      { name: "Object-oriented programming", slug: "oop", symbol: "objects" },
      { name: "Software testing", slug: "testing", symbol: "testing" },
      { name: "Regression testing", slug: "regression-testing", symbol: "regression" },
      { name: "Production debugging", slug: "debugging", symbol: "debugging" },
      { name: "Concurrency", slug: "concurrency", symbol: "concurrency" },
      { name: "Workflow automation", slug: "automation", symbol: "automation" },
      { name: "API integration", slug: "api-integration", symbol: "integration" },
    ],
  },
  {
    id: "computer-science",
    label: "Computer science",
    skills: [
      { name: "Data structures", slug: "data-structures", symbol: "structures" },
      { name: "Algorithms", slug: "algorithms", symbol: "algorithms" },
      { name: "Dynamic programming", slug: "dynamic-programming", symbol: "dynamic" },
      { name: "Operating systems", slug: "operating-systems", symbol: "systems" },
      { name: "Memory management", slug: "memory-management", symbol: "memory" },
      { name: "Algorithmic complexity", slug: "algorithmic-complexity", symbol: "complexity" },
      { name: "Distributed systems", slug: "distributed-systems", symbol: "distributed" },
    ],
  },
  {
    id: "security",
    label: "Security & trust",
    skills: [
      { name: "Cryptography", slug: "cryptography", symbol: "cryptography" },
      { name: "Information security", slug: "information-security", symbol: "security" },
      { name: "Authentication", slug: "authentication", symbol: "authentication" },
      { name: "Threat modelling", slug: "threat-modelling", symbol: "threat" },
      { name: "Data provenance", slug: "data-provenance", symbol: "provenance" },
      { name: "Auditability", slug: "auditability", symbol: "audit" },
      { name: "Secure communications", slug: "secure-communications", symbol: "secureCommunication" },
      { name: "Digital signatures", slug: "digital-signatures", symbol: "signature" },
      { name: "Privacy by design", slug: "privacy", symbol: "privacy" },
    ],
  },
  {
    id: "design",
    label: "Design & product",
    skills: [
      { name: "Figma", slug: "figma" },
      { name: "Framer", slug: "framer" },
      { name: "Blender", slug: "blender" },
      { name: "WordPress", slug: "wordpress" },
      { name: "Interface design", slug: "interface-design", symbol: "interface" },
      { name: "Prototyping", slug: "prototyping", symbol: "prototype" },
      { name: "Product design", slug: "product-design", symbol: "product" },
      { name: "Audience research", slug: "audience-research", symbol: "research" },
    ],
  },
  {
    id: "management",
    label: "Business & management",
    skills: [
      { name: "Accounting", slug: "accounting", symbol: "accounting" },
      { name: "Microeconomics", slug: "microeconomics", symbol: "microeconomics" },
      { name: "Macroeconomics", slug: "macroeconomics", symbol: "macroeconomics" },
      { name: "Finance", slug: "finance", symbol: "finance" },
      { name: "Banking", slug: "banking", symbol: "banking" },
      { name: "Investment banking", slug: "investment-banking", symbol: "investment" },
      { name: "Marketing", slug: "marketing", symbol: "marketing" },
      { name: "Digital marketing", slug: "digital-marketing", symbol: "digitalMarketing" },
      { name: "Product management", slug: "product-management", symbol: "management" },
      { name: "Financial research", slug: "financial-research", symbol: "financialResearch" },
      { name: "ESG & sustainability reporting", slug: "esg", symbol: "sustainability" },
    ],
  },
];
