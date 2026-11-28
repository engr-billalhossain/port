export type SkillGroup = {
  id: "languages" | "frontend" | "backend" | "databases" | "auth" | "tools";
  category: string;
  items: string[];
};

export type Project = {
  id: "tuitora" | "bazardor" | "booknest";
  name: string;
  type: string;
  summary: string;
  description: string;
  features: string[];
  architecture: string;
  stack: string[];
  demoUrl: string;
  repositoryUrl: string;
};

export type EducationItem = {
  name: string;
  organization: string;
  detail: string;
  period: string;
  kind: "degree" | "certification";
};

// Edit profile details and links here; components consume this data directly.
export const portfolio = {
  name: "Billal Hossain",
  initials: "BH",
  brand: "Billal",
  role: "Full-Stack Developer",
  headline: "Software Engineer & Full-Stack Web Developer",
  location: "Dhaka, Bangladesh",
  timezone: "GMT+6",
  goal: "Software Engineering / Web Development Internship",
  availableFor: "Open to Software Engineering Internships",
  email: "info.billalhossain001@gmail.com",
  // Set a public/ image path here (e.g. "/profile.jpg") to show your photo.
  profileImage: "/profile.png" as string | null,
  resumeUrl:
    "https://drive.google.com/file/d/1qCMZ-U7PoQ5eY-MWb_fvtKlMnqlqGJjG/view?usp=drive_link",
  socials: {
    github: "https://github.com/engr-billalhossain",
    linkedin: "https://www.linkedin.com/in/engr-billalhossain/",
  },
  seoDescription:
    "Billal Hossain — Software Engineer and Full-Stack Web Developer from Dhaka, Bangladesh. Building fast, accessible web products with Next.js, TypeScript, Node.js, PostgreSQL and MongoDB. Open to software engineering internships.",
  keywords: [
    "Billal Hossain",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Software Engineering Intern",
    "Dhaka",
    "Bangladesh",
  ],
  hero: {
    lead: "Engineering scalable, modern",
    highlight: "full-stack web applications.",
    intro:
      "I'm a Computer Science & Engineering student at AIUB majoring in Software Engineering. I design and ship full-stack applications with Next.js, TypeScript and Node.js — from clean, accessible interfaces to secure APIs, authentication and payments.",
  },
  quickFacts: {
    education: "BSc CSE · AIUB",
    graduation: "Graduating Jan 2027",
  },
  // The stack shown in the hero ticker and the profile card.
  coreStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    ".NET",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "Stripe",
    "BetterAuth",
    "JWT",
    "Git",
    "Vercel",
  ],
  about: {
    eyebrow: "About me",
    title: "Engineering with the whole product in mind.",
    paragraphs: [
      "I'm a Computer Science and Engineering student specialising in Software Engineering. I enjoy owning a feature end to end — shaping a clear user interface, designing the API and data model behind it, and shipping it to production.",
      "I care about code that is readable, tested and easy for the next engineer to change. My background in Software Quality Testing means I think about edge cases, requirements and reviews from the very first commit.",
    ],
    lookingFor:
      "I'm looking for a software engineering or web development internship where I can contribute to a real product, learn from an experienced team and grow into a dependable full-stack engineer.",
    highlights: [
      {
        title: "Full-Stack Delivery",
        description:
          "Connect accessible, responsive interfaces to well-structured REST APIs, auth flows and databases.",
        label: "Design → Deliver",
      },
      {
        title: "Problem Solving",
        description:
          "Strong programming fundamentals across C++, Java and Python to reason about trade-offs and edge cases.",
        label: "Think → Improve",
      },
      {
        title: "Quality & Testing",
        description:
          "A Software Quality Testing mindset applied to requirements, implementation and code review.",
        label: "Build → Verify",
      },
    ],
  },
  sections: {
    skills: {
      eyebrow: "Skills",
      title: "Technical Arsenal",
      description: "Technologies and frameworks I use to bring ideas to life.",
    },
    projects: {
      eyebrow: "Featured work",
      title: "Projects built around real user needs.",
      description:
        "Full-stack applications designed, built and deployed end to end. Each one is live — open the demo or read the case study.",
    },
    education: {
      eyebrow: "Education",
      title: "A strong engineering foundation.",
      description:
        "Formal study and focused, project-based training that shape how I approach software.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something great together.",
      description:
        "I'm currently open to internship opportunities and collaborations. Whether you have a role, a project or a question, my inbox is always open.",
    },
    footerTagline: "Software Engineer & Full-Stack Developer · Dhaka, Bangladesh",
  },
  copyrightYear: 2026,
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

// Update these groups as your skills grow; badge UI is generated from this list.
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: [
      "C",
      "C++",
      "C#",
      "Java",
      "Python",
      "PHP",
      "TypeScript",
      "JavaScript (ES6+)",
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "HeroUI", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    category: "Backend & Frameworks",
    items: ["Node.js", "Express.js", "REST APIs", "ASP.NET Core MVC",  "TypeORM","ASP.NET Core Web API", "Entity Framework Core"],
  },
  {
    id: "databases",
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQL Server"],
  },
  {
    id: "auth",
    category: "Auth & Payments",
    items: ["BetterAuth", "JWT", "Google OAuth", "Stripe", "SSLCommerce"],
  },
  {
    id: "tools",
    category: "Deployment & Tools",
    items: ["Git & GitHub", "Figma", "Trello", "Netlify", "Vercel"],
  },
];

// Edit project content here, not in the cards.
export const projects: Project[] = [
  {
    id: "tuitora",
    name: "Tuitora",
    type: "EdTech · Learning platform",
    summary:
      "A learning platform that connects students with tutors and the tools they need to make steady, measurable progress.",
    description:
      "Tuitora brings students and tutors together in one focused learning experience. I built the product end to end — from the responsive Next.js interface to the REST API, authentication and data layer — with an emphasis on clear user flows and reusable UI patterns.",
    features: [
      "Separate student and tutor experiences organised around clear learning goals.",
      "Responsive course and lesson discovery that works across screen sizes.",
      "Reusable, consistent component library for a cohesive product feel.",
      "Accessible states and clear feedback throughout key user flows.",
    ],
    architecture:
      "A Next.js and TypeScript client consumes a Node.js REST API. Authentication protects user-specific routes, and learning data is persisted in MongoDB behind the application boundary. Deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    demoUrl: "https://tuitora-client.vercel.app",
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
  {
    id: "bazardor",
    name: "Bazardor",
    type: "E-commerce · Marketplace",
    summary:
      "A modern marketplace that makes browsing products, comparing details and checking out simple and dependable.",
    description:
      "Bazardor is a full-stack commerce experience focused on fast product discovery and a frictionless purchase journey. I designed the component-driven storefront and the product and order APIs behind it, keeping payment logic isolated on the server.",
    features: [
      "Fast, responsive product discovery and browsing.",
      "Detailed product pages that help shoppers make informed decisions.",
      "A streamlined cart and checkout journey.",
      "Thoughtful loading, empty and error states across the interface.",
    ],
    architecture:
      "A component-driven Next.js storefront backed by Express.js product and order APIs with PostgreSQL for relational data. Payment processing is isolated behind a server-side integration.",
    stack: ["Next.js", "React", "TypeScript", "Express.js", "PostgreSQL"],
    demoUrl: "https://bazardor-dotcom.vercel.app",
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
  {
    id: "booknest",
    name: "BookNest",
    type: "Productivity · Personal library",
    summary:
      "A book discovery and personal library app for readers who want one calm place to explore and organise their books.",
    description:
      "BookNest gives readers a single, distraction-free space to discover books and manage a personal collection. I built the React client and typed API boundaries, separating each reader's collection from the shared book catalogue.",
    features: [
      "Browse and discover books through a clean catalogue interface.",
      "Keep a personal collection organised in one place.",
      "Find any title quickly with intuitive search and filtering.",
      "A responsive reading dashboard for mobile and desktop.",
    ],
    architecture:
      "A React and TypeScript client reads and updates the catalogue through typed Node.js API endpoints. User collections are stored in MongoDB separately from shared book data.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    demoUrl: "https://booknest-client-seven.vercel.app",
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
];

// Add real dates or certificate URLs when available; none are assumed here.
export const education: EducationItem[] = [
  {
    name: "BSc in Computer Science & Engineering",
    organization: "American International University-Bangladesh (AIUB)",
    detail:
      "Major in Software Engineering — coursework in data structures & algorithms, OOP, databases, software quality testing and software project management.",
    period: "Expected Jan 2027",
    kind: "degree",
  },
  {
    name: "Complete Web Development",
    organization: "Programming Hero",
    detail:
      "Intensive, project-based training in modern full-stack JavaScript development — React, Next.js, Node.js, Express and MongoDB.",
    period: "Certified",
    kind: "certification",
  },
  {
    name: "Programming & Problem Solving",
    organization: "Phitron",
    detail:
      "Structured training in C/C++, data structures, algorithms and competitive problem solving.",
    period: "Certified",
    kind: "certification",
  },
];
