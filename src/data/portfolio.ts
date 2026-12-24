export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  context: string;
  source: "resume" | "github";
}

export interface SkillCategory {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
  items: SkillItem[];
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
  linkNote: string;
  accentHue: string;
  plateLabel: string;
  plateKeywords: string[];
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
    resumeTagline:
      "Computer Science Undergraduate | Frontend Development | Application Security",
    heroHeadline: "Building digital experiences with purpose.",
    aboutHeadline: "Craft, clarity, and security-minded interfaces.",
    summary:
      "Computer Science and Engineering undergraduate interested in frontend development, UI/UX design and application security. Experienced in building responsive web applications and accessible interfaces through academic and practical projects.",
    aboutParagraphs: [
      "I am a B.E. Computer Science and Engineering undergraduate at Agni College of Technology in Chennai (2024–2028), drawn to the intersection of thoughtful frontend engineering, intuitive UI/UX design, and application security.",
      "Across academic and practical projects, I focus on building responsive web applications and accessible interfaces that feel calm, clear, and purposeful for the people who use them.",
      "I enjoy learning through hands-on building — whether designing separate role-based dashboards for agricultural logistics, integrating live captions and text-to-speech for accessible learning, or shaping security-awareness web tools.",
    ],
    pillars: [
      {
        title: "Frontend Engineering",
        detail: "Responsive, component-driven web applications built with React.js, Next.js, JavaScript, and Tailwind CSS.",
      },
      {
        title: "UI/UX & Accessibility",
        detail: "Designing inclusive flows, clear visual hierarchy, and accessible features like live captions and text-to-speech.",
      },
      {
        title: "Security Mindset",
        detail: "Growing focus on application security and cybersecurity through upcoming and ongoing internships and campus projects.",
      },
      {
        title: "Continuous Learning",
        detail: "Hands-on exploration through Smart India Hackathon participation, innovation ambassador sessions, and independent builds.",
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
      "Open to frontend development, UI/UX design, and application security learning collaborations.",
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
          context: "Used in AgriStore and AccessLearn interfaces",
          source: "resume",
        },
        {
          name: "Next.js",
          context: "App Router storefront architecture in Feathers Badminton",
          source: "resume",
        },
        {
          name: "JavaScript",
          context: "Core frontend interactivity and client-side logic",
          source: "resume",
        },
        {
          name: "Tailwind CSS",
          context: "Utility-first responsive layouts and design systems",
          source: "resume",
        },
      ],
    },
    {
      id: "programming",
      index: "02",
      label: "Programming",
      shortLabel: "Programming",
      summary:
        "Languages listed on my resume and verified across my public project repositories.",
      items: [
        {
          name: "Python",
          context: "Backend logic for CyberShield-Campus and security demos",
          source: "resume",
        },
        {
          name: "JavaScript",
          context: "Browser-side application logic and UI state",
          source: "resume",
        },
        {
          name: "TypeScript",
          context: "Verified in public Feathers Badminton repository",
          source: "github",
        },
      ],
    },
    {
      id: "backend",
      index: "03",
      label: "Backend & Databases",
      shortLabel: "Backend",
      summary:
        "Lightweight backend services and managed database platforms used in practical builds.",
      items: [
        {
          name: "Flask",
          context: "Web framework powering CyberShield-Campus",
          source: "resume",
        },
        {
          name: "Supabase",
          context: "Backend and data layer for AgriStore and AccessLearn",
          source: "resume",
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
          context: "Interface prototyping and visual design exploration",
          source: "resume",
        },
        {
          name: "UI/UX Design",
          context: "Applied across projects and Tamizhan Skills Rise internship",
          source: "resume",
        },
      ],
    },
    {
      id: "tools",
      index: "05",
      label: "Development Tools",
      shortLabel: "Tools",
      summary:
        "Workflow tools verified from my active public repositories and deployments.",
      items: [
        {
          name: "Git & GitHub",
          context: "Version control and public source hosting (meghana022007-ai)",
          source: "github",
        },
        {
          name: "Vercel",
          context: "Frontend deployment verified via live Feathers storefront",
          source: "github",
        },
      ],
    },
  ] satisfies SkillCategory[],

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
        "Built role-separated dashboard experiences using React and Supabase as listed on the resume and public repository.",
      stack: ["React", "Supabase"],
      repoUrl: "https://github.com/meghana022007-ai/agristore",
      linkNote: "Public GitHub repository verified; live deployment not listed.",
      accentHue: "#8C0F1A",
      plateLabel: "ROLE-BASED LOGISTICS",
      plateKeywords: ["FARMERS", "WAREHOUSES", "TRANSPORT"],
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
        "Developed accessible frontend interfaces supporting captioning, speech output, and distinct student and teacher views.",
      stack: ["React", "Supabase"],
      linkNote: "Listed on resume; public repository and live preview pending.",
      accentHue: "#6E0A12",
      plateLabel: "ACCESSIBLE INTERFACES",
      plateKeywords: ["CAPTIONS", "TEXT-TO-SPEECH", "INCLUSIVE"],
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
      linkNote: "Public repository and live Vercel deployment verified.",
      accentHue: "#B3202C",
      plateLabel: "STOREFRONT ARCHITECTURE",
      plateKeywords: ["COMPARE", "WISHLIST", "CART"],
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
        "Built the awareness application combining quiz modules and threat reporting using Python and Flask.",
      stack: ["Python", "Flask"],
      linkNote: "Listed on resume; public repository and live preview pending.",
      accentHue: "#7A0D16",
      plateLabel: "AWARENESS & REPORTING",
      plateKeywords: ["QUIZZES", "THREATS", "CAMPUS"],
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
        "A platform interface allowing users to explore satellite imagery through natural-language queries built during Smart India Hackathon.",
      contribution:
        "Contributed to frontend development for the natural-language satellite query experience.",
      stack: ["Frontend Development"],
      linkNote: "Listed on resume; public repository and live preview pending.",
      accentHue: "#9E1824",
      plateLabel: "SATELLITE QUERIES",
      plateKeywords: ["NATURAL LANGUAGE", "IMAGERY", "SIH"],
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
      note: "Incoming role listed on resume starting January 2027; detailed responsibilities will be added once commenced.",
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
      note: "Scheduled internship beginning December 25, 2026; responsibilities will be updated upon completion.",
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
      note: "Currently listed internship window (December 2026 – January 2027); specific deliverables are not detailed on the current resume.",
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
      note: "Completed internship period focused on UI/UX design as listed on the resume.",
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
