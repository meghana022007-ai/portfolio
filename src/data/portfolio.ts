export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  iconKey:
    | "react"
    | "nextjs"
    | "javascript"
    | "typescript"
    | "html5"
    | "tailwind"
    | "python"
    | "flask"
    | "supabase"
    | "figma"
    | "responsive"
    | "ui"
    | "accessibility"
    | "hierarchy"
    | "git"
    | "github"
    | "vercel"
    | "appsec"
    | "cybersec"
    | "phishing"
    | "awareness"
    | "securedev";
  context: string;
  discipline: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  editorialHeading: string;
  summary: string;
  relatedProjects: string[];
  items: SkillItem[];
}

export interface ProjectPreview {
  id: string;
  label: string;
  caption: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  keywords: string[];
  accentShift?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  teamContext?: string;
  keyFeatures: string[];
  learningOutcomes?: string[];
  stack: string[];
  tag?: string;
  repoUrl?: string;
  liveUrl?: string;
  surfaceTint: string;
  plateLabel: string;
  mockupUrlLabel?: string;
  previews: ProjectPreview[];
}

export type ExperienceStatus = "completed" | "ongoing" | "upcoming";

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  employmentType?: string;
  startDate: string;
  endDate?: string;
  duration: string;
  status: ExperienceStatus;
  statusLabel: string;
  focus: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  logo?: string;
  organizationUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  cgpa: string;
  location: string;
  description: string;
}

export interface RecognitionItem {
  id: string;
  type: "Certification" | "Volunteering";
  categoryLabel: string;
  title: string;
  issuer: string;
  detail: string;
  contribution?: string;
  certificateUrl?: string;
  certificateType?: "image" | "pdf";
}

export const PORTFOLIO_DATA = {
  identity: {
    firstName: "MEGHANA",
    fullName: "Meghana N",
    monogram: "MN.",
    location: "Chennai, India",
    heroGreeting: "Designed to feel.",
    heroIdentity: "FRONTEND DEVELOPMENT · UI/UX DESIGN · APPLICATION SECURITY",
    heroDescription:
      "I'm a Computer Science undergraduate exploring the intersection of development, design and cybersecurity. I build intuitive, accessible digital experiences with thoughtful interfaces and a security-minded approach.",
    aboutHeading: "MORE THAN just code.",
    aboutSectionLabel: "ABOUT ME",
    aboutParagraphs: [
      "I'm a Computer Science and Engineering undergraduate at Agni College of Technology, with a growing passion for frontend development, UI/UX design and application security.",
      "What excites me about technology is the opportunity to turn ideas into meaningful digital experiences. I enjoy understanding how people interact with software, translating complex requirements into intuitive interfaces and developing applications that balance functionality, accessibility and visual design.",
      "Through hands-on projects, internships and hackathons, I've explored different areas of software development while expanding my understanding of cybersecurity and secure application practices.",
      "My goal is to become a well-rounded technology professional who brings together creativity, technical knowledge and a security-conscious mindset to build purposeful digital solutions.",
    ],
    pillars: [
      {
        index: "01",
        discipline: "DEVELOPMENT",
        iconKey: "development" as const,
        title: "Engineering meaningful experiences",
        detail:
          "Building responsive, component-driven web applications using modern frontend technologies, with attention to usability, maintainability and performance.",
      },
      {
        index: "02",
        discipline: "DESIGN",
        iconKey: "design" as const,
        title: "Designing with purpose",
        detail:
          "Creating intuitive and accessible interfaces through thoughtful visual hierarchy, user-centred design and consistent interaction patterns.",
      },
      {
        index: "03",
        discipline: "SECURITY",
        iconKey: "security" as const,
        title: "Building with security in mind",
        detail:
          "Developing my understanding of application security, cybersecurity fundamentals and secure software practices through practical projects and professional learning.",
      },
    ],
  },

  contact: {
    email: "meghana022007@gmail.com",
    linkedin: "https://www.linkedin.com/in/meghana-n-b208a4321/",
    linkedinHandle: "linkedin.com/in/meghana-n-b208a4321",
    github: "https://github.com/meghana022007-ai",
    githubHandle: "github.com/meghana022007-ai",
    resumePath: "/resume.pdf",
    closingHeading: "LET'S BUILD something meaningful.",
    availabilityNote:
      "I'm always interested in exploring new opportunities, collaborating on meaningful projects and connecting with people who share a passion for technology, design and security.",
    closingNote:
      "Whether it's a professional opportunity, a creative collaboration or simply a conversation about ideas, I'd love to hear from you.",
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
    degree: "Bachelor of Engineering",
    specialization: "Computer Science and Engineering",
    period: "2024 — 2028",
    cgpa: "9.36 / 10",
    location: "Chennai, India",
    description:
      "Developing a strong foundation in computer science while exploring modern software development, interface design and cybersecurity through practical projects.",
  } satisfies EducationItem,

  skillCategories: [
    {
      id: "frontend",
      index: "01",
      label: "Frontend Development",
      shortLabel: "Frontend",
      editorialHeading: "Building for the web.",
      summary:
        "Responsive interfaces, component-driven architecture and interactive experiences.",
      relatedProjects: [
        "feathers-badminton",
        "agristore",
        "accesslearn",
        "satquery-ai",
      ],
      items: [
        {
          name: "React.js",
          iconKey: "react",
          context: "Role-based dashboards and accessible learning interfaces",
          discipline: "Library",
        },
        {
          name: "Next.js",
          iconKey: "nextjs",
          context: "App Router architecture powering Feathers Badminton",
          discipline: "Framework",
        },
        {
          name: "JavaScript",
          iconKey: "javascript",
          context: "Interactive client logic and dynamic UI state",
          discipline: "Language",
        },
        {
          name: "HTML5",
          iconKey: "html5",
          context: "Semantic markup for web platforms and AgriStore foundations",
          discipline: "Markup",
        },
        {
          name: "Tailwind CSS",
          iconKey: "tailwind",
          context: "Responsive layouts and consistent design token systems",
          discipline: "Styling",
        },
      ],
    },
    {
      id: "programming",
      index: "02",
      label: "Programming",
      shortLabel: "Programming",
      editorialHeading: "Logic and structure.",
      summary:
        "Clear application code, client-side state and structured problem-solving.",
      relatedProjects: ["cybershield-campus", "feathers-badminton", "agristore"],
      items: [
        {
          name: "Python",
          iconKey: "python",
          context: "Application logic behind CyberShield Campus",
          discipline: "Language",
        },
        {
          name: "JavaScript",
          iconKey: "javascript",
          context: "Frontend interactivity across React and web projects",
          discipline: "Language",
        },
        {
          name: "TypeScript",
          iconKey: "typescript",
          context: "Type-safe Next.js codebase in Feathers Badminton",
          discipline: "Typed JS",
        },
      ],
    },
    {
      id: "backend",
      index: "03",
      label: "Backend & Database",
      shortLabel: "Backend",
      editorialHeading: "Connecting data and logic.",
      summary:
        "Pairing clean frontend views with lightweight servers and hosted database services.",
      relatedProjects: ["agristore", "accesslearn", "cybershield-campus"],
      items: [
        {
          name: "Supabase",
          iconKey: "supabase",
          context: "Backend and database layer for AgriStore and AccessLearn",
          discipline: "Database",
        },
        {
          name: "Flask",
          iconKey: "flask",
          context: "Lightweight Python web backend for CyberShield Campus",
          discipline: "Framework",
        },
      ],
    },
    {
      id: "design",
      index: "04",
      label: "UI/UX & Accessibility",
      shortLabel: "UI/UX",
      editorialHeading: "Designing for everyone.",
      summary:
        "Thoughtful hierarchy, inclusive interactions and interfaces that stay clear across screens.",
      relatedProjects: ["accesslearn", "agristore", "feathers-badminton"],
      items: [
        {
          name: "Figma",
          iconKey: "figma",
          context: "Interface design and visual layout exploration",
          discipline: "Tool",
        },
        {
          name: "Responsive interface design",
          iconKey: "responsive",
          context: "Fluid layouts tuned across desktop, tablet and mobile",
          discipline: "Practice",
        },
        {
          name: "User interface design",
          iconKey: "ui",
          context: "Applied across projects and Tamizhan Skills Rise internship",
          discipline: "Practice",
        },
        {
          name: "Accessibility",
          iconKey: "accessibility",
          context: "Live captions, text-to-speech and keyboard-friendly flows",
          discipline: "Inclusive",
        },
        {
          name: "Visual hierarchy",
          iconKey: "hierarchy",
          context: "Clear typography, spacing and scannable information flow",
          discipline: "Craft",
        },
      ],
    },
    {
      id: "security",
      index: "05",
      label: "Cybersecurity & Application Security",
      shortLabel: "Security",
      editorialHeading: "Thinking about safety early.",
      summary:
        "Foundational threat awareness, phishing education and security-minded software habits.",
      relatedProjects: ["cybershield-campus"],
      items: [
        {
          name: "Cybersecurity fundamentals",
          iconKey: "cybersec",
          context: "Ongoing internships at Codec Technologies and CodeAlpha",
          discipline: "Foundations",
        },
        {
          name: "Application security fundamentals",
          iconKey: "appsec",
          context: "Core focus area ahead of NasCraft Digitals",
          discipline: "Focus",
        },
        {
          name: "Phishing awareness",
          iconKey: "phishing",
          context: "Explainable suspicious-link insights in CyberShield Campus",
          discipline: "Awareness",
        },
        {
          name: "Digital threat awareness",
          iconKey: "awareness",
          context: "Quizzes and campus threat reporting in CyberShield Campus",
          discipline: "Awareness",
        },
        {
          name: "Secure software development fundamentals",
          iconKey: "securedev",
          context: "Developing security-minded habits across web builds",
          discipline: "Foundations",
        },
      ],
    },
    {
      id: "tools",
      index: "06",
      label: "Development Tools",
      shortLabel: "Tools",
      editorialHeading: "Shipping and maintaining.",
      summary:
        "Version control, public repositories and live web deployments.",
      relatedProjects: ["feathers-badminton", "agristore"],
      items: [
        {
          name: "Git",
          iconKey: "git",
          context: "Version control and clean project history",
          discipline: "Workflow",
        },
        {
          name: "GitHub",
          iconKey: "github",
          context: "Public source hosting and repository management",
          discipline: "Platform",
        },
        {
          name: "Vercel",
          iconKey: "vercel",
          context: "Live frontend deployments for Feathers and AgriStore",
          discipline: "Hosting",
        },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "feathers-badminton",
      index: "01",
      title: "Feathers Badminton",
      subtitle: "Equipment E-Commerce Platform",
      category: "E-commerce · Frontend Development",
      role: "Frontend Developer",
      shortDescription:
        "A modern badminton equipment e-commerce platform focused on creating an intuitive, responsive and visually engaging shopping experience.",
      overview:
        "Feathers Badminton is a responsive web storefront designed for players browsing badminton rackets, footwear, bags and accessories. The interface emphasizes clear product hierarchy, quick navigation and smooth shopping interactions across screen sizes.",
      problem:
        "Online sports equipment shopping requires clear product information, intuitive navigation and a convenient browsing experience so players can evaluate gear before choosing.",
      solution:
        "A responsive Next.js storefront combining categorized equipment browsing, side-by-side product comparison, wishlist management and shopping cart interactions in a cohesive layout.",
      contribution:
        "Developed customer-facing frontend interfaces, product browsing experiences and shopping interactions using modern web technologies.",
      keyFeatures: [
        "Responsive storefront across desktop, tablet and mobile viewports",
        "Product browsing across rackets, footwear, bags and accessories",
        "Side-by-side product comparison workflow",
        "Wishlist management for shortlisted equipment",
        "Interactive shopping cart flow",
        "Clear product information interfaces",
      ],
      learningOutcomes: [
        "Structuring scalable App Router storefront views with reusable TypeScript components.",
        "Balancing visual product presentation with responsive navigation and scannable metadata.",
        "Managing multi-step client-side interactions across browsing, comparison and cart flows.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      repoUrl: "https://github.com/meghana022007-ai/feathers",
      liveUrl: "https://feature-kappa.vercel.app/",
      surfaceTint: "#3D3554",
      plateLabel: "STOREFRONT",
      mockupUrlLabel: "feature-kappa.vercel.app",
      previews: [
        {
          id: "cover",
          label: "Storefront",
          caption:
            "Customer-facing storefront hero, search bar and category navigation.",
          src: "/projects/feathers/cover.webp",
          alt: "Feathers Badminton live storefront showing the hero section, search bar, navigation menus and shuttlecock visual",
          width: 1600,
          height: 863,
          keywords: ["NEXT.JS", "COMPARE", "WISHLIST", "CART"],
          accentShift: "80% 24%",
        },
      ],
    },
    {
      id: "cybershield-campus",
      index: "02",
      title: "CyberShield Campus",
      subtitle: "Campus Cybersecurity Platform",
      category: "Cybersecurity · Web Application",
      role: "Web Application Developer",
      shortDescription:
        "A campus-focused cybersecurity application designed to improve awareness of suspicious links, phishing attempts and digital threats.",
      overview:
        "CyberShield Campus brings approachable cybersecurity education and practical awareness tools into a single web application built for students and campus communities.",
      problem:
        "Students and campus users may encounter suspicious digital content without sufficient knowledge to recognize potential security risks.",
      solution:
        "A Python and Flask web application pairing explainable suspicious-link preview signals with interactive security quizzes and a structured campus threat-reporting flow.",
      contribution:
        "Developed a web-based cybersecurity awareness application using Python and Flask, with an emphasis on accessible interfaces and practical security education.",
      keyFeatures: [
        "Cybersecurity awareness activities tailored for campus users",
        "Suspicious-link inspection preview with human-readable notes",
        "Interactive security quiz modules",
        "Structured campus threat reporting flow",
        "Explainable security insights explaining why a pattern may be risky",
      ],
      learningOutcomes: [
        "Translating technical phishing and URL risk cues into plain, understandable language.",
        "Connecting Python and Flask backend routes to clean, approachable web views.",
        "Designing educational security flows that encourage careful digital habits without fear tactics.",
      ],
      stack: ["Python", "Flask"],
      surfaceTint: "#352F4A",
      plateLabel: "SECURITY AWARENESS",
      mockupUrlLabel: "cybershield-campus",
      previews: [
        {
          id: "cover",
          label: "Interface",
          caption:
            "Application hero and illustrative explainable suspicious-URL preview panel.",
          src: "/projects/cybershield/cover.webp",
          alt: "CyberShield Campus web interface displaying the hero section and an illustrative explainable URL preview card",
          width: 1600,
          height: 709,
          keywords: ["PYTHON", "FLASK", "AWARENESS", "REPORTING"],
          accentShift: "76% 24%",
        },
      ],
    },
    {
      id: "agristore",
      index: "03",
      title: "AgriStore",
      subtitle: "Agricultural Storage & Logistics",
      category: "Agricultural Technology · Web Platform",
      role: "Frontend & UI Developer",
      shortDescription:
        "A digital platform connecting farmers, warehouse owners and transport providers to simplify agricultural storage and logistics coordination.",
      overview:
        "AgriStore organizes post-harvest storage and transportation into role-specific web dashboards, giving farmers, warehouse owners and transport providers clearer visibility into shared logistics workflows.",
      problem:
        "Agricultural storage and transportation often involve fragmented communication between farmers, storage providers and logistics services.",
      solution:
        "A role-based React and Supabase web platform providing tailored dashboards for discovering storage options, managing warehouse listings and coordinating transport.",
      contribution:
        "Designed and developed role-based interfaces and dashboard experiences using React and Supabase.",
      keyFeatures: [
        "Farmer dashboard for browsing and requesting storage",
        "Warehouse owner dashboard for managing storage availability",
        "Transport provider dashboard for coordination",
        "Agricultural storage discovery interface",
        "Logistics coordination workflows across participants",
        "Role-based application experiences backed by Supabase",
      ],
      learningOutcomes: [
        "Designing distinct information architectures for three separate user roles within one platform.",
        "Integrating React frontend flows with Supabase-backed application data.",
        "Keeping operational forms and booking views readable for practical day-to-day use.",
      ],
      stack: ["React", "Supabase"],
      repoUrl: "https://github.com/meghana022007-ai/agristore",
      liveUrl: "https://agristore-peach.vercel.app/",
      surfaceTint: "#38314D",
      plateLabel: "ROLE-BASED PLATFORM",
      mockupUrlLabel: "agristore-peach.vercel.app",
      previews: [
        {
          id: "cover",
          label: "Platform",
          caption:
            "Public landing experience introducing warehouse discovery and instant booking.",
          src: "/projects/agristore/cover.webp",
          alt: "AgriStore web platform landing page highlighting warehouse storage search and booking",
          width: 1600,
          height: 905,
          keywords: ["REACT", "SUPABASE", "FARMERS", "WAREHOUSES"],
          accentShift: "78% 24%",
        },
      ],
    },
    {
      id: "accesslearn",
      index: "04",
      title: "AccessLearn",
      subtitle: "Accessible Learning Platform",
      category: "Educational Technology · Accessibility",
      role: "Frontend Developer",
      shortDescription:
        "An accessible learning platform designed to support inclusive digital education through assistive features and role-based learning experiences.",
      overview:
        "AccessLearn explores how classroom web interfaces can build inclusive support directly into everyday lessons, serving both students and teachers with focused assistive tools.",
      problem:
        "Traditional digital learning platforms may not adequately address the accessibility requirements of learners with different needs.",
      solution:
        "Separate student and teacher interfaces built with React and Supabase that integrate live captioning and text-to-speech directly into the learning experience.",
      contribution:
        "Developed accessible interface experiences and learning workflows using modern frontend technologies.",
      keyFeatures: [
        "Separate student and teacher interfaces",
        "Live captioning support during learning sessions",
        "Built-in text-to-speech playback",
        "Accessible learning experiences focused on readability",
        "Role-based navigation between teaching and study views",
      ],
      learningOutcomes: [
        "Prioritizing inclusive interaction patterns alongside standard visual layout decisions.",
        "Integrating assistive features such as captions and speech playback smoothly into classroom UI flows.",
      ],
      stack: ["React", "Supabase"],
      surfaceTint: "#322C46",
      plateLabel: "ACCESSIBLE LEARNING",
      previews: [
        {
          id: "concept",
          label: "Concept",
          caption:
            "Conceptual representation of inclusive classroom learning centered on captions, speech and clarity.",
          keywords: ["LIVE CAPTIONS", "TEXT-TO-SPEECH", "INCLUSIVE"],
          accentShift: "74% 28%",
        },
      ],
    },
    {
      id: "satquery-ai",
      index: "05",
      title: "SatQuery AI",
      subtitle: "Smart India Hackathon",
      category: "Geospatial Technology · Smart India Hackathon",
      role: "Frontend Contributor",
      teamContext: "Smart India Hackathon Team Project",
      tag: "Smart India Hackathon",
      shortDescription:
        "A satellite imagery exploration platform designed to simplify interaction with geospatial information through natural-language queries.",
      overview:
        "Developed as part of a Smart India Hackathon team project, SatQuery AI investigates how conversational, natural-language queries can make satellite imagery easier to explore.",
      problem:
        "Accessing and interpreting satellite imagery can require specialized technical knowledge and complex interfaces.",
      solution:
        "A web-based exploration experience built collaboratively for Smart India Hackathon, designed around conversational query inputs over satellite imagery.",
      contribution:
        "Contributed to frontend development as part of the Smart India Hackathon project team, focusing on the user-facing experience for interacting with satellite imagery queries.",
      keyFeatures: [
        "Natural-language query interaction over satellite imagery",
        "User-facing exploration interface developed collaboratively",
        "Built within the Smart India Hackathon team scope",
      ],
      learningOutcomes: [
        "Collaborating on frontend user journeys inside a fast-paced hackathon team.",
        "Simplifying complex geospatial concepts into approachable query-driven UI patterns.",
      ],
      stack: ["Frontend Development"],
      surfaceTint: "#3A3350",
      plateLabel: "GEOSPATIAL · SIH",
      previews: [
        {
          id: "concept",
          label: "Concept",
          caption:
            "Conceptual representation of conversational exploration over orbital geospatial imagery.",
          keywords: ["NATURAL LANGUAGE", "GEOSPATIAL", "SIH"],
          accentShift: "78% 22%",
        },
      ],
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "nascraft-digitals",
      organization: "NasCraft Digitals",
      role: "Application Security Engineer",
      startDate: "January 2027",
      duration: "Expected Jan 2027",
      status: "upcoming",
      statusLabel: "Upcoming",
      focus: "Application Security",
      description:
        "An upcoming professional opportunity focused on application security and the development of security-conscious software practices.",
      responsibilities: [
        "Incoming role — commencement pending official joining.",
        "Focus area centered on application security and secure software practices.",
      ],
      skills: ["Application Security"],
    },
    {
      id: "codealpha",
      organization: "CodeAlpha",
      role: "Cyber Security Intern",
      employmentType: "Virtual internship",
      startDate: "December 25, 2026",
      endDate: "January 25, 2027",
      duration: "Dec 25, 2026 — Jan 25, 2027",
      status: "ongoing",
      statusLabel: "Ongoing",
      focus: "Cybersecurity",
      description:
        "A virtual cybersecurity internship focused on practical technical learning and the development of cybersecurity knowledge.",
      responsibilities: [
        "Commenced December 25, 2026 as a virtual cybersecurity internship.",
        "Focused on foundational cybersecurity concepts and practical learning.",
      ],
      skills: ["Cybersecurity"],
    },
    {
      id: "codec-technologies",
      organization: "Codec Technologies",
      role: "Cybersecurity Intern",
      startDate: "December 2026",
      endDate: "January 2027",
      duration: "Dec 2026 — Jan 2027",
      status: "ongoing",
      statusLabel: "Ongoing",
      focus: "Cybersecurity",
      description:
        "Developing practical knowledge of cybersecurity concepts, digital threat awareness and security-conscious software practices through internship-based learning.",
      responsibilities: [
        "Building foundational understanding of cybersecurity principles and threat awareness.",
        "Applying security-conscious habits alongside ongoing software development learning.",
      ],
      skills: ["Cybersecurity"],
    },
    {
      id: "tamizhan-skills-rise",
      organization: "Tamizhan Skills Rise",
      role: "UI/UX Intern",
      startDate: "June 2026",
      endDate: "July 2026",
      duration: "Jun — Jul 2026",
      status: "completed",
      statusLabel: "Completed",
      focus: "UI/UX Design",
      description:
        "Explored user interface design and user experience principles, with a focus on visual hierarchy, intuitive layouts and user-centred digital experiences.",
      responsibilities: [
        "Applied core UI/UX design fundamentals focused on clarity and visual hierarchy.",
        "Explored user-centred layout structures for digital interfaces.",
      ],
      skills: ["UI/UX Design", "Figma"],
    },
  ] satisfies ExperienceItem[],

  recognition: [
    {
      id: "innovation-ambassador",
      type: "Certification",
      categoryLabel: "Certification",
      title: "Innovation Ambassador — Foundation Level",
      issuer: "MoE's Innovation Cell & AICTE",
      detail: "16 sessions · 30 hours",
    },
    {
      id: "suraksha-2026",
      type: "Volunteering",
      categoryLabel: "Volunteering · Community Welfare",
      title: "Suraksha 2026",
      issuer: "Hygiene-Kit Initiative",
      detail:
        "Participated in a community welfare initiative supporting hygiene awareness and the assembly of essential hygiene kits.",
      contribution: "Individual contribution: 16 hygiene kits assembled.",
    },
  ] satisfies RecognitionItem[],
} as const;
