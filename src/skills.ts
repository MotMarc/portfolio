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

// Skills are supplied by the owner or supported by the supplied CV.

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming languages",
    skills: [
      {
        name: "Python",
        slug: "python",
      },
      {
        name: "Java",
        slug: "java",
      },
      {
        name: "C",
        slug: "c",
      },
      {
        name: "C++",
        slug: "cplusplus",
      },
      {
        name: "C#",
        slug: "csharp",
      },
      {
        name: "JavaScript",
        slug: "javascript",
      },
      {
        name: "Swift",
        slug: "swift",
      },
      {
        name: "Scala",
        slug: "scala",
      },
      {
        name: "Haskell",
        slug: "haskell",
      },
      {
        name: "HTML",
        slug: "html5",
      },
      {
        name: "CSS",
        slug: "css3",
      },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: [
      {
        name: "React",
        slug: "react",
      },
      {
        name: "Django",
        slug: "django",
      },
      {
        name: "Node.js",
        slug: "nodejs",
      },
      {
        name: "Flask",
        slug: "flask",
      },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    skills: [
      {
        name: "TensorFlow",
        slug: "tensorflow",
      },
      {
        name: "Deep learning",
        slug: "deep-learning",
        symbol: "brain",
      },
      {
        name: "Natural language processing",
        slug: "nlp",
        symbol: "language",
      },
      {
        name: "Retrieval-augmented generation (RAG)",
        slug: "rag",
        symbol: "retrieval",
      },
      {
        name: "Search algorithms",
        slug: "search",
        symbol: "search",
      },
      {
        name: "Monte Carlo tree search (MCTS)",
        slug: "mcts",
        symbol: "tree",
      },
      {
        name: "spaCy",
        slug: "spacy",
      },
      {
        name: "OpenCV",
        slug: "opencv",
      },
    ],
  },
  {
    id: "data",
    label: "Data",
    skills: [
      {
        name: "SQL",
        slug: "sql",
        symbol: "database",
      },
      {
        name: "PostgreSQL",
        slug: "postgresql",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & infrastructure",
    skills: [
      {
        name: "AWS EC2",
        slug: "aws-ec2",
      },
      {
        name: "Amazon S3",
        slug: "aws-s3",
      },
      {
        name: "Docker",
        slug: "docker",
      },
      {
        name: "Linux",
        slug: "linux",
      },
      {
        name: "Microsoft Azure",
        slug: "azure",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & engineering",
    skills: [
      {
        name: "Git",
        slug: "git",
      },
      {
        name: "GitHub",
        slug: "github",
      },
      {
        name: "Software testing",
        slug: "testing",
        symbol: "testing",
      },
      {
        name: "Concurrency",
        slug: "concurrency",
        symbol: "concurrency",
      },
    ],
  },
  {
    id: "security",
    label: "Security",
    skills: [
      {
        name: "Cryptography",
        slug: "cryptography",
        symbol: "cryptography",
      },
      {
        name: "Information security",
        slug: "information-security",
        symbol: "security",
      },
    ],
  },
  {
    id: "design",
    label: "Design & web",
    skills: [
      {
        name: "Figma",
        slug: "figma",
      },
      {
        name: "Framer",
        slug: "framer",
      },
      {
        name: "Blender",
        slug: "blender",
      },
      {
        name: "WordPress",
        slug: "wordpress",
      },
    ],
  },
  {
    id: "management",
    label: "Business & management",
    skills: [
      {
        name: "Accounting",
        slug: "accounting",
        symbol: "accounting",
      },
      {
        name: "Microeconomics",
        slug: "microeconomics",
        symbol: "microeconomics",
      },
      {
        name: "Macroeconomics",
        slug: "macroeconomics",
        symbol: "macroeconomics",
      },
      {
        name: "Finance",
        slug: "finance",
        symbol: "finance",
      },
      {
        name: "Banking",
        slug: "banking",
        symbol: "banking",
      },
      {
        name: "Investment banking",
        slug: "investment-banking",
        symbol: "investment",
      },
      {
        name: "Marketing",
        slug: "marketing",
        symbol: "marketing",
      },
      {
        name: "Digital marketing",
        slug: "digital-marketing",
        symbol: "digitalMarketing",
      },
    ],
  },
];
