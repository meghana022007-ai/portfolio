export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  context: string;
  discipline: string;
}

export interface ProjectCategory {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectPreview {
  id: string;
  label: string;
  caption: string;
  src?: string;
  alt?: string;
  keywords: string[];
  accentShift?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  tag?: string;
  repoUrl?: string;
  liveUrl?: string;
  accentHue: string;
  plateLabel: string;
  previews: ProjectPreview[];
}

export type ExperienceStatus = "completed" | "ongoing" | "upcoming";

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  status: ExperienceStatus;
  statusLabel: string;
  focus: string;
  note: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  location: string;
}

export interface RecognitionItem {
  id: string;
  type: "Certification" | "Volunteering";
  title: string;
  issuer: string;
  detail: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    firstName: "MEGHANA",
    fullName: "Meghana N",
    monogram: "M.",
    location: "Chennai, India",
    roles: [
      "Computer Science Undergraduate",
      "Frontend Developer",
      "UI/UX Enthusiast",
    ],
    heroStatements: [
      { lead: "Design with", emphasis: "intent." },
      { lead: "Develop with", emphasis: "precision." },
      { lead: "Build with", emphasis: "security." },
    ],
    heroHeadline:
      "Design with intent. Develop with precision. Build with security.",
    aboutHeadline: "Craft, clarity, and security-minded interfaces.",
    summary:
      "Computer Science and Engineering undergraduate interested in frontend development, UI/UX design and application security. Experienced in building responsive web applications and accessible interfaces through academic and practical projects.",
    aboutParagraphs: [
      "I am a B.E. Computer Science and Engineering undergraduate at Agni College of Technology in Chennai (2024–2028), drawn to the intersection of thoughtful frontend engineering, intuitive UI/UX design, and application security.",
      "Across academic and practical projects, I focus on building responsive web applications and accessible interfaces that feel calm, clear, and purposeful for the people who use them.",
      "I enjoy learning through hands-on building — whether designing role-based dashboards for agricultural logistics, integrating live captions and text-to-speech for accessible learning, or shaping security-awareness web tools.",
    ],
    pillars: [
      {
        title: "Frontend Engineering",
        detail:
          "Responsive, component-driven web applications built with React.js, Next.js, JavaScript, and Tailwind CSS.",
      },
      {
        title: "UI/UX & Accessibility",
        detail:
          "Designing inclusive flows, clear visual hierarchy, and accessible features like live captions and text-to-speech.",
      },
      {
        title: "Security Mindset",
        detail:
          "Deepening focus on application security and cybersecurity through upcoming and ongoing internships and campus projects.",
      },
      {
        title: "Continuous Learning",
        detail:
          "Hands-on exploration through Smart India Hackathon participation, innovation ambassador sessions, and independent builds.",
      },
    ],
  },

  contact: {
    email: "meghana022007@gmail.com",
    linkedin: "https://linkedin.com/in/meghana-n-b208a4321/",
    linkedinHandle: "linkedin.com/in/meghana-n-b208a4321",
    github: "https://github.com/meghana022007-ai",
    githubHandle: "github.com/meghana022007-ai",
    resumePath: "/resume.pdf",
    closingHeadline: "Let's build something meaningful.",
    availabilityNote:
      "Open to frontend development, UI/UX design, and application security collaborations.",
  },

  navItems: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ] satisfies NavItem[],

  education: {
    institution: "Agni College of Technology",
    degree: "B.E. Computer Science and Engineering",
    period: "2024–2028",
    cgpa: "9.36/10",
    location: "Chennai, India",
  } satisfies EducationItem,

  skillCategories: [
    {
      id: "frontend",
      index: "01",
      label: "Frontend Development",
      shortLabel: "Frontend",
      summary:
        "Component-driven, responsive web interfaces focused on visual clarity and usability.",
      items: [
        {
          name: "React.js",
          context: "Powering multi-role dashboards and accessible learning interfaces",
          discipline: "UI Library",
        },
        {
          name: "Next.js",
          context: "App Router storefront architecture in Feathers Badminton",
          discipline: "Framework",
        },
        {
          name: "JavaScript",
          context: "Interactive client-side logic and dynamic application state",
          discipline: "Language",
        },
        {
          name: "Tailwind CSS",
          context: "Responsive layouts, design tokens, and polished styling systems",
          discipline: "Styling",
        },
      ],
    },
    {
      id: "programming",
      index: "02",
      label: "Programming",
      shortLabel: "Programming",
      summary:
        "Core languages used across frontend engineering, web backends, and security tooling.",
      items: [
        {
          name: "Python",
          context: "Backend logic for CyberShield-Campus and security workflows",
          discipline: "Backend",
        },
        {
          name: "JavaScript",
          context: "Browser-side interactivity, state management, and UI engineering",
          discipline: "Web",
        },
        {
          name: "TypeScript",
          context: "Type-safe component and storefront architecture in Feathers Badminton",
          discipline: "Typed Web",
        },
      ],
    },
    {
      id: "backend",
      index: "03",
      label: "Backend & Databases",
      shortLabel: "Backend",
      summary:
        "Lightweight web frameworks and managed data platforms powering full-stack projects.",
      items: [
        {
          name: "Flask",
          context: "Python web framework powering CyberShield-Campus",
          discipline: "Framework",
        },
        {
          name: "Supabase",
          context: "Managed backend and database layer for AgriStore and AccessLearn",
          discipline: "Data Layer",
        },
      ],
    },
    {
      id: "design",
      index: "04",
      label: "UI/UX Design",
      shortLabel: "UI/UX",
      summary:
        "User-centered interface design grounded in accessibility, legibility, and clear flows.",
      items: [
        {
          name: "Figma",
          context: "Wireframing, interface prototyping, and visual exploration",
          discipline: "Tooling",
        },
        {
          name: "UI/UX Design",
          context: "Applied across personal builds and the Tamizhan Skills Rise internship",
          discipline: "Practice",
        },
      ],
    },
    {
      id: "tools",
      index: "05",
      label: "Development Tools",
      shortLabel: "Tools",
      summary:
        "Everyday workflow tools supporting version control, collaboration, and deployment.",
      items: [
        {
          name: "Git & GitHub",
          context: "Version control, project history, and collaborative repositories",
          discipline: "Workflow",
        },
        {
          name: "Vercel",
          context: "Frontend builds, previews, and production hosting",
          discipline: "Deployment",
        },
      ],
    },
  ] satisfies ProjectCategory[],

  projects: [
    {
      id: "agristore",
      index: "01",
      title: "AgriStore",
      subtitle: "Agricultural Storage & Logistics",
      category: "Web Platform",
      shortDescription:
        "Agricultural storage and logistics platform connecting farmers, warehouse owners and transport providers through separate dashboards.",
      problem:
        "Farmers, warehouse owners, and transport providers need a coordinated way to discover storage capacity and manage crop logistics without disconnected communication.",
      solution:
        "A React and Supabase web platform organizing the workflow around dedicated role-based dashboards for farmers, warehouse owners, and transport providers.",
      contribution:
        "Designed and built role-separated dashboard experiences using React and Supabase.",
      stack: ["React", "Supabase"],
      repoUrl: "https://github.com/meghana022007-ai/agristore",
      accentHue: "#8C0F1A",
      plateLabel: "ROLE-BASED LOGISTICS",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Unified storage & crop logistics ecosystem",
          keywords: ["FARMERS", "WAREHOUSES", "TRANSPORT"],
          accentShift: "78% 24%",
        },
        {
          id: "dashboards",
          label: "Dashboards",
          caption: "Separate tailored portals for each stakeholder role",
          keywords: ["ROLE ACCESS", "BOOKING", "STATUS"],
          accentShift: "22% 72%",
        },
        {
          id: "data-layer",
          label: "Data Flow",
          caption: "React frontend coordinated with a Supabase backend",
          keywords: ["REACT", "SUPABASE", "WORKFLOW"],
          accentShift: "52% 18%",
        },
      ],
    },
    {
      id: "accesslearn",
      index: "02",
      title: "AccessLearn",
      subtitle: "Inclusive Learning Experience",
      category: "Accessibility & EdTech",
      shortDescription:
        "Accessible learning platform with live captions, text-to-speech and student and teacher interfaces.",
      problem:
        "Digital classrooms often overlook learners who benefit from real-time visual captions and audio reading assistance alongside structured teacher workflows.",
      solution:
        "A React and Supabase platform integrating live captions and text-to-speech directly into separate student and teacher interfaces.",
      contribution:
        "Developed accessible frontend interfaces supporting live captions, text-to-speech output, and distinct student and teacher views.",
      stack: ["React", "Supabase"],
      accentHue: "#6E0A12",
      plateLabel: "ACCESSIBLE INTERFACES",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Inclusive digital classroom built around clarity",
          keywords: ["CAPTIONS", "TEXT-TO-SPEECH", "INCLUSIVE"],
          accentShift: "74% 28%",
        },
        {
          id: "student",
          label: "Student View",
          caption: "Focused lesson experience with real-time captioning",
          keywords: ["LIVE TEXT", "AUDIO", "READABILITY"],
          accentShift: "28% 68%",
        },
        {
          id: "teacher",
          label: "Teacher View",
          caption: "Structured interface tailored for classroom guidance",
          keywords: ["LESSONS", "CLARITY", "REACT"],
          accentShift: "62% 20%",
        },
      ],
    },
    {
      id: "feathers-badminton",
      index: "03",
      title: "Feathers Badminton",
      subtitle: "Equipment E-Commerce Frontend",
      category: "E-Commerce",
      shortDescription:
        "E-commerce frontend with product comparison, wishlist and shopping cart features.",
      problem:
        "Choosing specialized badminton gear requires comparing specifications side by side while saving shortlisted items smoothly through to cart.",
      solution:
        "A Next.js storefront combining product comparison, wishlist management, and shopping cart workflows in a focused responsive interface.",
      contribution:
        "Engineered customer-facing Next.js e-commerce views covering comparison, wishlist, and cart journeys.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      repoUrl: "https://github.com/meghana022007-ai/feathers",
      liveUrl: "https://feature-kappa.vercel.app",
      accentHue: "#B3202C",
      plateLabel: "STOREFRONT ARCHITECTURE",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Specialized badminton equipment storefront",
          keywords: ["COMPARE", "WISHLIST", "CART"],
          accentShift: "80% 24%",
        },
        {
          id: "comparison",
          label: "Comparison",
          caption: "Side-by-side specification evaluation flow",
          keywords: ["SPECS", "SHORTLIST", "NEXT.JS"],
          accentShift: "24% 70%",
        },
        {
          id: "checkout",
          label: "Cart Flow",
          caption: "Streamlined wishlist-to-cart shopping experience",
          keywords: ["RESPONSIVE", "TYPESCRIPT", "TAILWIND"],
          accentShift: "58% 18%",
        },
      ],
    },
    {
      id: "cybershield-campus",
      index: "04",
      title: "CyberShield-Campus",
      subtitle: "Campus Security Awareness",
      category: "Application Security",
      shortDescription:
        "Cybersecurity awareness application with quizzes and threat reporting.",
      problem:
        "Campus communities need approachable, practical tools to build everyday cybersecurity awareness and report potential threats clearly.",
      solution:
        "A Python and Flask web application pairing interactive awareness quizzes with a straightforward threat-reporting flow.",
      contribution:
        "Built the awareness application combining interactive quiz modules and threat reporting using Python and Flask.",
      stack: ["Python", "Flask"],
      accentHue: "#7A0D16",
      plateLabel: "AWARENESS & REPORTING",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Practical cybersecurity awareness for campus communities",
          keywords: ["QUIZZES", "THREATS", "CAMPUS"],
          accentShift: "76% 24%",
        },
        {
          id: "quizzes",
          label: "Quizzes",
          caption: "Interactive learning modules reinforcing safe habits",
          keywords: ["AWARENESS", "SCENARIOS", "PYTHON"],
          accentShift: "26% 74%",
        },
        {
          id: "reporting",
          label: "Reporting",
          caption: "Direct threat-reporting workflow built with Flask",
          keywords: ["FLASK", "RESPONSE", "SAFETY"],
          accentShift: "50% 20%",
        },
      ],
    },
    {
      id: "satquery-ai",
      index: "05",
      title: "SatQuery AI",
      subtitle: "Smart India Hackathon",
      category: "Hackathon Frontend",
      tag: "Smart India Hackathon",
      shortDescription:
        "Contributed to frontend development for a platform supporting natural-language queries over satellite imagery.",
      problem:
        "Interpreting satellite imagery typically requires specialized tooling, making natural-language exploration valuable for faster understanding.",
      solution:
        "A platform interface allowing users to explore satellite imagery through natural-language queries developed during Smart India Hackathon.",
      contribution:
        "Contributed to frontend development for the natural-language satellite query experience.",
      stack: ["Frontend Development"],
      accentHue: "#9E1824",
      plateLabel: "SATELLITE QUERIES",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Conversational exploration over satellite imagery",
          keywords: ["NATURAL LANGUAGE", "IMAGERY", "SIH"],
          accentShift: "78% 22%",
        },
        {
          id: "query-ui",
          label: "Query Interface",
          caption: "Frontend designed for clear prompt-to-insight interaction",
          keywords: ["PROMPTS", "VISUALS", "CLARITY"],
          accentShift: "24% 66%",
        },
        {
          id: "hackathon",
          label: "Hackathon Build",
          caption: "Rapidly crafted for Smart India Hackathon",
          keywords: ["COLLABORATION", "UI", "SPEED"],
          accentShift: "56% 18%",
        },
      ],
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "nascraft-digitals",
      organization: "NasCraft Digitals",
      role: "Application Security Engineer (Incoming)",
      duration: "Expected Jan 2027",
      status: "upcoming",
      statusLabel: "Upcoming",
      focus: "Application Security",
      note: "Incoming application security engineering role beginning January 2027, focused on secure software practices and modern web applications.",
      skills: ["Application Security"],
    },
    {
      id: "codealpha",
      organization: "CodeAlpha",
      role: "Cyber Security Intern (Incoming)",
      duration: "Dec 25, 2026 – Jan 25, 2027",
      status: "upcoming",
      statusLabel: "Upcoming",
      focus: "Cybersecurity",
      note: "Upcoming cybersecurity internship beginning December 25, 2026, building foundational security awareness and analysis experience.",
      skills: ["Cybersecurity"],
    },
    {
      id: "codec-technologies",
      organization: "Codec Technologies",
      role: "Cybersecurity Intern",
      duration: "Dec 2026 – Jan 2027",
      status: "ongoing",
      statusLabel: "Ongoing",
      focus: "Cybersecurity",
      note: "Ongoing cybersecurity internship exploring practical security principles and defensive workflows.",
      skills: ["Cybersecurity"],
    },
    {
      id: "tamizhan-skills-rise",
      organization: "Tamizhan Skills Rise",
      role: "UI/UX Intern",
      duration: "Jun – Jul 2026",
      status: "completed",
      statusLabel: "Completed",
      focus: "UI/UX Design",
      note: "Completed internship focused on user-centered interface design and clear digital experiences.",
      skills: ["UI/UX Design", "Figma"],
    },
  ] satisfies ExperienceItem[],

  recognition: [
    {
      id: "innovation-ambassador",
      type: "Certification",
      title: "Innovation Ambassador Foundation",
      issuer: "MIC / AICTE",
      detail: "16 sessions, 30 hours.",
    },
    {
      id: "suraksha-2026",
      type: "Volunteering",
      title: "Suraksha 2026",
      issuer: "Hygiene-Kit Initiative",
      detail: "Volunteered in a hygiene-kit initiative, assembling 16 kits.",
    },
  ] satisfies RecognitionItem[],
} as const;
