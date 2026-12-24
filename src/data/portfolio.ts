export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  context: string;
  discipline: string;
}

export interface SkillCategory {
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
  surfaceTint: string;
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
    heroGreeting: "Hi, I'm Meghana.",
    heroIdentity: "Developer. Designer. Security enthusiast.",
    heroDescription:
      "I'm a Computer Science undergraduate passionate about frontend development, UI/UX design and application security. I enjoy building digital experiences that are intuitive, accessible and secure.",
    roles: [
      "Developer",
      "Designer",
      "Security enthusiast",
    ],
    aboutHeading: "Get to know me.",
    aboutPrimary:
      "I'm Meghana, a Computer Science and Engineering undergraduate at Agni College of Technology. My interests lie at the intersection of software development, design and cybersecurity.",
    aboutSecondary:
      "I enjoy creating applications that combine thoughtful interfaces with practical functionality. Through projects, internships and continuous learning, I'm developing my skills in building accessible, user-focused and secure digital solutions.",
    pillars: [
      {
        title: "Frontend Development",
        detail:
          "Responsive, component-driven web applications built with React.js, Next.js, JavaScript, and Tailwind CSS.",
      },
      {
        title: "UI/UX & Accessibility",
        detail:
          "Clean visual hierarchy, thoughtful flows, and inclusive features such as live captions and text-to-speech.",
      },
      {
        title: "Application Security",
        detail:
          "Building my foundation in cybersecurity and secure development through internships and practical projects.",
      },
      {
        title: "Continuous Learning",
        detail:
          "Growing steadily through hackathons, workshops, certifications, and hands-on experimentation.",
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
    closingHeading: "Let's connect.",
    availabilityNote:
      "I'm open to new opportunities, meaningful collaborations and conversations about technology, design and security.",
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
        "Component-driven, responsive interfaces focused on clarity and usability.",
      items: [
        {
          name: "React.js",
          context: "Building multi-role dashboards and accessible learning interfaces",
          discipline: "UI Library",
        },
        {
          name: "Next.js",
          context: "Structuring App Router storefronts like Feathers Badminton",
          discipline: "Framework",
        },
        {
          name: "JavaScript",
          context: "Writing interactive client-side logic and state flows",
          discipline: "Language",
        },
        {
          name: "Tailwind CSS",
          context: "Styling responsive layouts and consistent interface systems",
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
        "Core languages I use across web development and security-focused projects.",
      items: [
        {
          name: "Python",
          context: "Backend logic for CyberShield-Campus and security demos",
          discipline: "Backend",
        },
        {
          name: "JavaScript",
          context: "Interactive browser logic and dynamic UI state",
          discipline: "Web",
        },
        {
          name: "TypeScript",
          context: "Typed component and storefront code in Feathers Badminton",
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
        "Lightweight frameworks and managed data services behind my web applications.",
      items: [
        {
          name: "Flask",
          context: "Web framework powering CyberShield-Campus",
          discipline: "Framework",
        },
        {
          name: "Supabase",
          context: "Backend and database layer for AgriStore and AccessLearn",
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
        "Designing clear, approachable interfaces with accessibility in mind.",
      items: [
        {
          name: "Figma",
          context: "Wireframing, prototyping, and layout exploration",
          discipline: "Tooling",
        },
        {
          name: "UI/UX Design",
          context: "Applied across personal projects and my internship at Tamizhan Skills Rise",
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
        "Daily tools I use to manage code, collaborate, and deploy applications.",
      items: [
        {
          name: "Git & GitHub",
          context: "Version control, project history, and collaboration",
          discipline: "Workflow",
        },
        {
          name: "Vercel",
          context: "Frontend builds, previews, and hosting",
          discipline: "Deployment",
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
        "A platform that connects farmers, warehouse owners, and transport providers through dedicated dashboards for storage and logistics.",
      problem:
        "Coordinating crop storage and transport often involves disconnected communication between farmers, warehouse owners, and logistics providers.",
      solution:
        "Built separate role-based dashboards with React and Supabase so each group can manage its part of the workflow in one place.",
      contribution:
        "Designed and built the role-separated dashboard experiences using React and Supabase.",
      stack: ["React", "Supabase"],
      repoUrl: "https://github.com/meghana022007-ai/agristore",
      surfaceTint: "#38314D",
      plateLabel: "ROLE-BASED PLATFORM",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Storage and crop logistics workflow in one platform",
          keywords: ["FARMERS", "WAREHOUSES", "TRANSPORT"],
          accentShift: "78% 24%",
        },
        {
          id: "dashboards",
          label: "Dashboards",
          caption: "Separate interfaces tailored to each user role",
          keywords: ["ROLE ACCESS", "BOOKING", "STATUS"],
          accentShift: "22% 72%",
        },
        {
          id: "data-layer",
          label: "Data Flow",
          caption: "React frontend paired with a Supabase backend",
          keywords: ["REACT", "SUPABASE", "WORKFLOW"],
          accentShift: "52% 18%",
        },
      ],
    },
    {
      id: "accesslearn",
      index: "02",
      title: "AccessLearn",
      subtitle: "Accessible Learning Platform",
      category: "Accessibility & EdTech",
      shortDescription:
        "A learning platform designed around accessibility, featuring live captions, text-to-speech, and separate views for students and teachers.",
      problem:
        "Many digital learning tools leave out built-in support for students who rely on live captions or audio playback while following lessons.",
      solution:
        "Integrated live captions and text-to-speech into structured student and teacher interfaces using React and Supabase.",
      contribution:
        "Built the accessible frontend views supporting captioning, speech output, and separate student and teacher flows.",
      stack: ["React", "Supabase"],
      surfaceTint: "#322C46",
      plateLabel: "ACCESSIBLE LEARNING",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Digital classroom designed for readability and access",
          keywords: ["CAPTIONS", "TEXT-TO-SPEECH", "INCLUSIVE"],
          accentShift: "74% 28%",
        },
        {
          id: "student",
          label: "Student View",
          caption: "Focused lesson interface with real-time captions",
          keywords: ["LIVE TEXT", "AUDIO", "READABILITY"],
          accentShift: "28% 68%",
        },
        {
          id: "teacher",
          label: "Teacher View",
          caption: "Structured interface for guiding classroom sessions",
          keywords: ["LESSONS", "CLARITY", "REACT"],
          accentShift: "62% 20%",
        },
      ],
    },
    {
      id: "feathers-badminton",
      index: "03",
      title: "Feathers Badminton",
      subtitle: "E-Commerce Frontend",
      category: "E-Commerce",
      shortDescription:
        "A badminton equipment storefront built with Next.js, including product comparison, wishlist management, and a shopping cart.",
      problem:
        "Players choosing badminton gear often want to compare specifications side by side before narrowing down a shortlist to buy.",
      solution:
        "Created a responsive storefront combining product comparison, a wishlist, and cart workflows in Next.js.",
      contribution:
        "Developed customer-facing e-commerce views covering comparison, wishlist, and shopping cart features.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      repoUrl: "https://github.com/meghana022007-ai/feathers",
      liveUrl: "https://feature-kappa.vercel.app",
      surfaceTint: "#3D3554",
      plateLabel: "STOREFRONT",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Focused storefront for badminton equipment",
          keywords: ["COMPARE", "WISHLIST", "CART"],
          accentShift: "80% 24%",
        },
        {
          id: "comparison",
          label: "Comparison",
          caption: "Side-by-side specification review for shortlisted gear",
          keywords: ["SPECS", "SHORTLIST", "NEXT.JS"],
          accentShift: "24% 70%",
        },
        {
          id: "checkout",
          label: "Cart Flow",
          caption: "Smooth transition from saved items to cart",
          keywords: ["RESPONSIVE", "TYPESCRIPT", "TAILWIND"],
          accentShift: "58% 18%",
        },
      ],
    },
    {
      id: "cybershield-campus",
      index: "04",
      title: "CyberShield-Campus",
      subtitle: "Cybersecurity Awareness App",
      category: "Application Security",
      shortDescription:
        "A web application built with Python and Flask to support campus cybersecurity awareness through quizzes and threat reporting.",
      problem:
        "Students need simple, approachable ways to practice basic cybersecurity habits and report suspicious incidents.",
      solution:
        "Combined interactive awareness quizzes with a straightforward threat-reporting workflow in a Python and Flask application.",
      contribution:
        "Built the quiz modules and threat-reporting flow using Python and Flask.",
      stack: ["Python", "Flask"],
      surfaceTint: "#352F4A",
      plateLabel: "SECURITY AWARENESS",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Campus cybersecurity awareness and reporting tool",
          keywords: ["QUIZZES", "REPORTING", "CAMPUS"],
          accentShift: "76% 24%",
        },
        {
          id: "quizzes",
          label: "Quizzes",
          caption: "Short interactive checks focused on everyday security habits",
          keywords: ["AWARENESS", "SCENARIOS", "PYTHON"],
          accentShift: "26% 74%",
        },
        {
          id: "reporting",
          label: "Reporting",
          caption: "Direct threat-reporting flow built with Flask",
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
      category: "Hackathon Project",
      tag: "Smart India Hackathon",
      shortDescription:
        "A Smart India Hackathon project allowing users to query satellite imagery using natural language. I contributed to the frontend development.",
      problem:
        "Working with satellite imagery usually requires specialized tools, making simpler query interfaces useful for exploration.",
      solution:
        "Contributed to a frontend interface supporting natural-language queries over satellite imagery during Smart India Hackathon.",
      contribution:
        "Contributed to frontend development for the natural-language satellite query experience.",
      stack: ["Frontend Development"],
      surfaceTint: "#3A3350",
      plateLabel: "SATELLITE QUERIES",
      previews: [
        {
          id: "overview",
          label: "Overview",
          caption: "Natural-language queries over satellite imagery",
          keywords: ["NATURAL LANGUAGE", "IMAGERY", "SIH"],
          accentShift: "78% 22%",
        },
        {
          id: "query-ui",
          label: "Interface",
          caption: "Frontend shaped around clear prompt-driven exploration",
          keywords: ["PROMPTS", "VISUALS", "CLARITY"],
          accentShift: "24% 66%",
        },
        {
          id: "hackathon",
          label: "Collaboration",
          caption: "Developed as part of Smart India Hackathon",
          keywords: ["TEAMWORK", "UI", "ITERATION"],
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
      note: "Incoming application security engineering role beginning January 2027, focused on secure software practices and web application security.",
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
      note: "Upcoming cybersecurity internship beginning December 25, 2026, building practical foundations in security analysis and awareness.",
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
      note: "Ongoing cybersecurity internship exploring core security principles and defensive workflows.",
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
