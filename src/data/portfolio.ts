export type SkillGroup = {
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
  brand: "Billal",
  headline: "Software Engineer & Full-Stack Web Developer",
  location: "Dhaka, Bangladesh",
  goal: "Software Engineering / Web Development Internship",
  availableFor: "Available for Software Engineering Internships",
  email: "info.billalhossain001@gmail.com",
  // Set a public/ image path here to replace the initials placeholder.
  profileImage: null as string | null,
  resumeUrl:
    "https://drive.google.com/file/d/1qCMZ-U7PoQ5eY-MWb_fvtKlMnqlqGJjG/view?usp=drive_link",
  socials: {
    github: "https://github.com/engr-billalhossain",
    linkedin: "https://www.linkedin.com/in/engr-billalhossain/",
  },
  seoDescription:
    "The portfolio of Billal Hossain, a Software Engineer and Full-Stack Web Developer based in Dhaka, Bangladesh.",
  hero: {
    lead: "I build thoughtful digital products",
    highlight: "from interface to infrastructure.",
    valueLines: [
      "I turn ideas into accessible, maintainable web experiences with modern full-stack tools.",
      "Grounded in software engineering fundamentals and a quality-first mindset.",
    ],
  },
  about: {
    eyebrow: "A little about me",
    title: "Engineering with the whole product in mind.",
    summary:
      "I'm a Computer Science and Engineering student focused on Software Engineering. I enjoy taking a feature from a clear user interface through reliable APIs and data design, while keeping code readable, testable, and useful to the people who depend on it.",
    highlights: [
      {
        title: "Full-Stack Architecture",
        description:
          "Connect clear, accessible interfaces to well-structured APIs and data models.",
        label: "Design / Deliver",
      },
      {
        title: "Problem Solving",
        description:
          "Use strong programming fundamentals to reason about trade-offs and edge cases.",
        label: "Think / Improve",
      },
      {
        title: "Quality & Testing",
        description:
          "Bring a Software Quality Testing mindset to requirements, implementation, and review.",
        label: "Build / Verify",
      },
    ],
  },
  sections: {
    skills: {
      eyebrow: "Tools of the trade",
      title: "A practical, full-stack toolkit.",
      description:
        "Technologies I have worked with across coursework, training, and personal projects.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects built around real user needs.",
      description:
        "A few featured builds. Project descriptions and repository links are editable in the central portfolio data file.",
    },
    education: {
      eyebrow: "Education & learning",
      title: "Building a strong engineering foundation.",
      description:
        "Formal study and focused training that continue to shape how I approach software.",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Have a project or opportunity in mind?",
      description:
        "I am open to internship opportunities, thoughtful collaborations, and conversations about building useful software.",
    },
    footerTagline: "Building with care in Dhaka, Bangladesh.",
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
    category: "Languages",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "C++",
      "C#",
      "Java",
      "Python",
      "C",
      "PHP",
    ],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "HTML5", "CSS3"],
  },
  {
    category: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      ".NET",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    category: "Auth, Payments & Tools",
    items: [
      "BetterAuth",
      "JWT",
      "Google OAuth",
      "Stripe",
      "Git",
      "GitHub",
      "Vercel",
      "SQT",
    ],
  },
];

// TODO: Replace the demo summaries, feature copy, architecture, and repository
// links with verified project details. Edit project content here, not in cards.
export const projects: Project[] = [
  {
    id: "tuitora",
    name: "Tuitora",
    type: "Learning platform | Featured project",
    summary:
      "A learning platform concept connecting students with the tools and people they need to make steady progress.",
    description:
      "Tuitora is a portfolio project concept for a focused online learning experience. Replace this dummy description with the real product story, your role, and the engineering decisions you made.",
    features: [
      "Student and tutor experiences organized around clear learning goals.",
      "Responsive course and lesson discovery across screen sizes.",
      "Reusable interface patterns for a consistent product experience.",
      "Accessible states and clear feedback throughout key user flows.",
    ],
    architecture:
      "Illustrative architecture: a Next.js client consuming a REST API, with authentication and persistent learning data behind the application boundary. Update this description to match the shipped implementation.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    demoUrl: "https://tuitora-client.vercel.app",
    // TODO: Edit description & repo link.
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
  {
    id: "bazardor",
    name: "Bazardor",
    type: "Commerce | Featured project",
    summary:
      "A marketplace concept designed to make browsing products and managing a purchase feel simple and dependable.",
    description:
      "Bazardor is a portfolio project concept for a modern commerce experience. Replace this dummy description with the actual audience, your contribution, and the product's measurable outcome.",
    features: [
      "Product discovery with a clear, responsive browsing experience.",
      "Product details that help shoppers make informed decisions.",
      "A streamlined cart and checkout journey.",
      "Thoughtful loading, empty, and error states across the interface.",
    ],
    architecture:
      "Illustrative architecture: a component-driven storefront backed by product and order APIs, with payment processing isolated behind a server-side integration. Update this to reflect the actual design.",
    stack: ["Next.js", "React", "TypeScript", "Express.js", "PostgreSQL"],
    demoUrl: "https://bazardor-dotcom.vercel.app",
    // TODO: Edit description & repo link.
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
  {
    id: "booknest",
    name: "BookNest",
    type: "Reading | Featured project",
    summary:
      "A book discovery and personal library concept for readers who want one calm place to explore and organize their books.",
    description:
      "BookNest is a portfolio project concept centered on a personal reading space. Replace this dummy description with the real feature set, your engineering role, and what you learned while building it.",
    features: [
      "Browse and discover books through a clean catalog interface.",
      "Keep a personal collection organized in one place.",
      "Quickly find a title with intuitive search and filtering.",
      "A responsive reading dashboard that works on mobile and desktop.",
    ],
    architecture:
      "Illustrative architecture: a web client that reads and updates a book catalog through typed API boundaries, with user collections stored separately from shared book data. Update this to match the actual implementation.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    demoUrl: "https://booknest-client-seven.vercel.app",
    // TODO: Edit description & repo link.
    repositoryUrl: "https://github.com/engr-billalhossain",
  },
];

// Add real dates or certificate URLs when available; none are assumed here.
export const education: EducationItem[] = [
  {
    name: "BSc in Computer Science & Engineering",
    organization: "American International University-Bangladesh (AIUB)",
    detail: "Major: Software Engineering",
    period: "Expected January 2027",
    kind: "degree",
  },
  {
    name: "Programming Hero Certification",
    organization: "Programming Hero",
    detail: "Training & certification",
    period: "Certification",
    kind: "certification",
  },
  {
    name: "Phitron Certification",
    organization: "Phitron",
    detail: "Training & certification",
    period: "Certification",
    kind: "certification",
  },
];
