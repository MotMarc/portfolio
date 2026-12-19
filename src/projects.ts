export interface ProjectImage {
  src: string;
  caption: string;
  alt: string;
  presentation?: "screen" | "phone" | "contain" | "illustration";
  position?: string;
  aspectRatio?: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status?: "Ongoing";
  proposedBy?: string;
  description: string;
  technologies: string[];
  surface: string;
  // Qualitative focus, not scores: x = software → AI; y = product → security.
  // Both coordinates range from -1 to 1 within the sphere's projected disc.
  map: { x: number; y: number };
  images: ProjectImage[];
}

// Descriptions are grounded in the owner's brief, CV and supplied screenshots.
// Originals are preserved; presentation crops are applied in CSS.
export const projects: Project[] = [
  {
    id: "ai-agent-personalities",
    map: { x: 0.45, y: 0.2 },
    title: "IBM · AI Agent Personalities",
    category: "IBM-proposed research project",
    status: "Ongoing",
    proposedBy: "IBM",
    description:
      "Dissertation project based on an IBM-proposed research topic, investigating how distinct personality profiles shape AI agents’ behaviour, communication and interactions. The research explores how personality influences the way agents interpret prompts, frame responses and engage with users or other agents. The aim is to better understand how these differences could inform the design of AI agents for different tasks and user needs.",
    technologies: [],
    surface: "#e8f0fb",
    images: [
      {
        src: "/projects/ai-agent-personalities-illustration.webp",
        caption: "Project illustration",
        alt: "Concept illustration of the same prompt branching to analytical, collaborative and exploratory AI agents. Illustrative personality styles, not research findings.",
        presentation: "illustration",
        aspectRatio: 2,
      },
    ],
  },
  {
    id: "gap",
    map: { x: 0.25, y: 0.78 },
    title: "GAP",
    category: "Security & media provenance",
    description:
      "A privacy-preserving attribution protocol for AI-generated media, using signed credentials to record origin and verify authenticity.",
    technologies: ["Python", "FastAPI", "Digital signatures"],
    surface: "#b6c4b8",
    images: [
      {
        src: "/projects/04-gap/01-gap-artifact-preview.png",
        caption: "Artifact preview",
        alt: "GAP showing a generated media artifact and its provenance verification action.",
        position: "50% 85%",
      },
      {
        src: "/projects/04-gap/02-gap-verified-provenance.png",
        caption: "Verified provenance",
        alt: "GAP verification results for artifact integrity, provider signature and supporting trust evidence.",
        position: "50% 75%",
      },
      {
        src: "/projects/04-gap/03-gap-protocol-overview.png",
        caption: "Protocol overview",
        alt: "GAP's overview of creating, publishing and verifying the provenance of AI-generated media.",
      },
    ],
  },
  {
    id: "stride",
    map: { x: -0.16, y: -0.87 },
    title: "Stride · Mind Over Matter",
    category: "Wellbeing & product design",
    description:
      "A wellbeing app bringing habits, weekly planning and progress into one calm daily view that adapts to a changing workload.",
    technologies: [],
    surface: "#dce2cf",
    images: [
      {
        src: "/projects/09-stride-mind-over-matter/01-stride-mind-over-matter-today.png",
        caption: "Today",
        alt: "Mind Over Matter's daily view with activity, sleep and diet habits, and a workload reminder.",
        presentation: "phone",
      },
      {
        src: "/projects/09-stride-mind-over-matter/02-stride-mind-over-matter-weekly-plan.png",
        caption: "Weekly plan",
        alt: "A weekly wellbeing plan combining exercise, diet and sleep with university and work commitments.",
        presentation: "phone",
      },
      {
        src: "/projects/09-stride-mind-over-matter/03-stride-mind-over-matter-habit-progress.png",
        caption: "Habit progress",
        alt: "Mind Over Matter showing habit progress and trends for exercise, diet and sleep.",
        presentation: "phone",
      },
    ],
  },
  {
    id: "chief-of-staff",
    map: { x: 0.75, y: -0.2 },
    title: "Chief of Staff",
    category: "AI & automation",
    description:
      "An AI workspace that turns calendars, emails and documents into daily briefs, meeting preparation and follow-ups.",
    technologies: ["Python", "Claude API", "Microsoft Teams"],
    surface: "#d9dfd1",
    images: [
      {
        src: "/projects/01-chief-of-staff/01-chief-of-staff-daily-workspace.png",
        caption: "Daily workspace",
        alt: "Chief of Staff dashboard with a daily schedule, meeting preparation and a personal AI assistant.",
      },
      {
        src: "/projects/01-chief-of-staff/02-chief-of-staff-daily-brief.png",
        caption: "Daily brief",
        alt: "A generated daily brief bringing together meetings, commitments and calendar conflicts.",
        position: "50% 24%",
      },
      {
        src: "/projects/01-chief-of-staff/03-chief-of-staff-mobile-schedule.png",
        caption: "Mobile schedule",
        alt: "The mobile Chief of Staff workspace showing meeting preparation and the day's schedule.",
        presentation: "phone",
      },
    ],
  },
  {
    id: "investor-mapping",
    map: { x: 0.13, y: -0.25 },
    title: "Investor Mapping",
    category: "AI & financial research",
    description:
      "Transforms investor websites and documents into searchable profiles, then matches funds to opportunities with source-linked research.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Azure"],
    surface: "#d9e1d9",
    images: [
      {
        src: "/projects/02-investor-mapping/01-investor-mapping-investor-comparison.png",
        caption: "Investor comparison",
        alt: "Investor Mapping comparing an opportunity with funds and displaying compatibility across investment criteria.",
        position: "50% 100%",
      },
      {
        src: "/projects/02-investor-mapping/02-investor-mapping-research-directory.png",
        caption: "Research directory",
        alt: "A searchable investor directory with firm websites and research review status.",
        position: "50% 20%",
      },
    ],
  },
  {
    id: "pi-review-agents",
    map: { x: 0.43, y: -0.64 },
    title: "PI Review Agents",
    category: "AI & audience research",
    description:
      "AI personas simulate consumer and financial-professional reactions to a product, helping compare pricing, usability and audience fit.",
    technologies: ["Python", "Claude API", "Streamlit"],
    surface: "#dfe5eb",
    images: [
      {
        src: "/projects/03-pi-review-agents/01-pi-review-agents-persona-selection.png",
        caption: "Persona selection",
        alt: "Persona Research Studio with audience filters and three selected financial research personas.",
        position: "50% 100%",
      },
      {
        src: "/projects/03-pi-review-agents/02-pi-review-agents-review-settings.png",
        caption: "Review settings",
        alt: "Review settings for individual or combined persona feedback, evidence conditions and repeated runs.",
        position: "50% 30%",
      },
    ],
  },
  {
    id: "tappedin",
    map: { x: -0.39, y: -0.33 },
    title: "TappedIn",
    category: "Software & recruitment",
    description:
      "A recruitment platform connecting employer job listings with candidates through skills-based matching and personalised recommendations.",
    technologies: [],
    surface: "#dce4ed",
    images: [
      {
        src: "/projects/05-tappedin/01-tappedin-employer-dashboard.png",
        caption: "Employer dashboard",
        alt: "TappedIn employer dashboard showing open positions, application counts and job management actions.",
      },
      {
        src: "/projects/05-tappedin/02-tappedin-job-matching.png",
        caption: "Job matching",
        alt: "TappedIn matching jobs to candidate skills, with relevance scores and job filters.",
      },
    ],
  },
  {
    id: "london-covid-19",
    map: { x: -0.44, y: 0.23 },
    title: "London COVID-19",
    category: "Data visualisation",
    description:
      "An interactive borough map for exploring London's COVID-19 data, comparing local statistics and filtering results by date.",
    technologies: [],
    surface: "#e8ddd7",
    images: [
      {
        src: "/projects/06-london-covid-19/01-london-covid-19-borough-map.png",
        caption: "Borough map",
        alt: "A hexagonal map of London boroughs shaded by COVID-19 data, with date filters.",
        presentation: "contain",
      },
      {
        src: "/projects/06-london-covid-19/02-london-covid-19-statistics.png",
        caption: "Borough statistics",
        alt: "The statistics view comparing COVID-19 figures across a selected date range.",
        presentation: "contain",
      },
    ],
  },
  {
    id: "world-of-zuul",
    map: { x: -0.78, y: -0.1 },
    title: "World of Zuul",
    category: "Game development",
    description:
      "A text adventure set around a university campus, with room exploration, inventory management and character conversations.",
    technologies: [],
    surface: "#c8d2cc",
    images: [
      {
        src: "/projects/07-world-of-zuul/01-world-of-zuul-exploration-and-inventory.png",
        caption: "Exploration & inventory",
        alt: "World of Zuul terminal gameplay showing room navigation and an inventory of collected items.",
        position: "50% 100%",
      },
      {
        src: "/projects/07-world-of-zuul/02-world-of-zuul-commands-and-conversation.png",
        caption: "Commands & conversation",
        alt: "World of Zuul gameplay with movement commands, item collection and a character conversation.",
        position: "50% 100%",
      },
    ],
  },
  {
    id: "property-viewer",
    map: { x: -0.62, y: -0.62 },
    title: "Property Viewer",
    category: "Desktop software",
    description:
      "A property exploration tool for browsing listings, saving favourites, viewing locations and comparing summary statistics.",
    technologies: ["Java"],
    surface: "#e2dfd6",
    images: [
      {
        src: "/projects/08-property-viewer/01-property-viewer-favourite-listing.png",
        caption: "Favourite listing",
        alt: "Property Viewer showing a saved Kensington listing, property details and browsing controls.",
        presentation: "contain",
      },
      {
        src: "/projects/08-property-viewer/02-property-viewer-viewing-statistics.png",
        caption: "Viewing statistics",
        alt: "Property Viewer summarising the number of properties viewed and their average price.",
        presentation: "contain",
      },
    ],
  },
  {
    id: "board-games-ai",
    map: { x: 0.7, y: 0.36 },
    title: "AI for non-deterministic board games",
    category: "Artificial intelligence",
    description:
      "Exploring how AI selects moves and plans ahead in board games shaped by chance and uncertain outcomes.",
    technologies: [],
    surface: "#d9dfd1",
    images: [
      {
        src: "/projects/board-games-ai-illustration.png",
        caption: "Project illustration",
        alt: "Illustrative cover: a board, dice and branching paths representing decisions under uncertainty. Not a project screenshot.",
        presentation: "illustration",
      },
    ],
  },
];
