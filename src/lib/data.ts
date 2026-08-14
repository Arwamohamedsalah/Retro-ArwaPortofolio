export const identity = {
  name: "Arwa Mohamed Salah",
  photoSrc: "/arwa-portrait.png",
  titles: [
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "Mobile App Developer",
    "UI/UX Designer",
  ] as const,
  location: "Aswan, Egypt",
  focus:
    "Frontend Developer || React.js Developer || Next.js Developer || Mobile App Developer || UI/UX Designer — bridging design and code for modern web & cross‑platform mobile apps.",
  email: "arwamohamedsalah05@gmail.com",
  freelanceYears: 2,
  links: {
    linkedin: "https://www.linkedin.com/in/arwamsalah/",
    github: "https://github.com/Arwamohamedsalah",
    behance: "https://www.behance.net/arwamohamedsalah",
    khamsat: "https://khamsat.com/user/arwa_mohamedsalah",
    mostaql: "https://mostaql.com/u/ArwaMsalah",
    upwork: "https://www.upwork.com/freelancers/~01c54a24ae01f8eb7e?mp_source=share",
  },
};

export const about = {
  headline: "Design-minded developer who ships pixel-perfect products.",
  summary: [
    "Passionate Full Stack Developer with expertise in React.js, Next.js, modern web technologies, and cross‑platform mobile development. Freelance for 2 years — shipping for real clients on Upwork, Khamsat, and Mostaql.",
    "Strong technical foundation in Front‑End Development and UI/UX Design — turning complex requirements into intuitive wireframes and high‑fidelity prototypes, then translating them into scalable, maintainable code.",
    "Business-aware mindset supported by an Accounting background, helping align product decisions with real-world goals.",
  ],
  bullets: [
    "Recently completed intensive training at ITI across Software Fundamentals, Front‑End, Mobile, and UI/UX tracks (2024–2026).",
    "Freelance for 2 years — delivering client work and scalable digital products.",
    "Strong focus on user‑centric design, accessibility, performance, and modern brand styling.",
  ],
};

export const experiences = [
  {
    period: "2024–2025",
    title: "ITI Intensive Training Camp — Software Fundamentals",
    description:
      "Software fundamentals, networking basics, operating systems, Linux, and core CS topics (data structures & algorithms).",
  },
  {
    period: "2025",
    title: "ITI Intensive Training Camp — Front‑End & Cross‑Platform Mobile",
    description:
      "Built responsive, component-driven UIs for web and mobile with strong UX focus and modern styling systems.",
  },
  {
    period: "2026",
    title: "ITI Intensive Training Camp — UI/UX Design",
    description:
      "End‑to‑end UI/UX process: user research, flows, wireframes, high‑fidelity UI, and interactive prototypes in Figma.",
  },
] as const;

export const clientProjects = [
  {
    name: "Qamar Samaya",
    type: "Freelance UI/UX Project",
    highlight:
      "Freelance UI/UX redesign with a brand-led interface in Figma — from structure to high-fidelity screens.",
    tags: ["Figma", "Brand UI", "Redesign"],
    href: "/projects/qamar-samaya",
    mock: "web" as const,
  },
  {
    name: "Magdi Yacoub Foundation Website",
    type: "Healthcare Institution (Team Project)",
    highlight:
      "Front website with accessibility-first responsive design, donation flow, and volunteer registration experience.",
    tags: ["React", "Tailwind CSS", "Accessibility", "Responsive Design"],
    href: "",
    mock: "web" as const,
  },
  {
    name: "Service Provider Platform (Khaylak)",
    type: "Freelance Client Project",
    highlight:
      "Service provider platform with JWT authentication, service catalog, and mobile-first UX optimized for SEO.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    href: "",
    mock: "web" as const,
  },
  {
    name: "Kafaa ElMetmiza Website",
    type: "Freelance Client Project",
    highlight:
      "Professional business website with responsive layout, interactive UI elements, contact forms, and social media integration.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    href: "",
    mock: "web" as const,
  },
  {
    name: "Masftco",
    type: "Freelance Full‑Stack Project",
    highlight:
      "MERN business application with secure API integration, scalable MongoDB schema, and optimized performance.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    href: "",
    mock: "web" as const,
  },
  {
    name: "TAM ALARABIYA",
    type: "Full‑Stack E‑commerce Client Project",
    highlight:
      "Complete e‑commerce solution with category management, responsive UI, secure backend, inventory and order flows, and production deployment.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    href: "",
    mock: "web" as const,
  },
  {
    name: "Kurdom",
    type: "Freelance Frontend — Real Estate Landing Page",
    highlight:
      "Frontend-only React landing page for a real-estate company — clear property story, strong first impression, and a conversion-focused layout.",
    tags: ["React.js", "Landing Page", "Real Estate"],
    href: "/projects/kurdom",
    mock: "web" as const,
  },
  {
    name: "Mada ElAqaria",
    type: "Freelance Frontend — Real Estate Landing Page",
    highlight:
      "Frontend React landing page for a real-estate brand — sections for projects, trust, and contact, built to look premium on every screen.",
    tags: ["React.js", "Landing Page", "Real Estate"],
    href: "/projects/mada-elaqaria",
    mock: "web" as const,
  },
] as const;

export const personalProjects = [
  {
    slug: "flucca",
    name: "ITI Graduation Project (Flucca)",
    type: "Full Stack Web/Mobile Application",
    year: "2025",
    role: "Full-stack developer",
    highlight:
      "Nile boat booking platform across web and mobile with MERN + React Native, JWT authentication, and Agile delivery.",
    idea:
      "A digital booking platform for Nile boat transportation — helping people discover, book, and manage river trips from phone or desktop.",
    details: [
      "Built a complete product for Nile boat booking across web and mobile, covering discovery, booking, and account flows.",
      "Implemented a responsive React frontend and a React Native mobile app so the same product works on both platforms.",
      "Designed MongoDB data models for trips, users, and bookings, with JWT authentication for secure sessions.",
      "Shipped a Node.js + Express REST API as the backend for the whole system.",
      "Styled the interface with Tailwind CSS for a fast, consistent, mobile-first look.",
      "Worked in Agile sprints from planning through delivery as an ITI graduation project.",
    ],
    tags: ["React", "React Native", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    technologies: [
      "React.js",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "Agile",
    ],
    mock: "ios" as const,
  },
  {
    slug: "lumina-bank",
    name: "Lumina Bank",
    type: "Frontend React — Fintech",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "A React frontend for a fintech banking experience — accounts, cards, and money flows with a clean, trustworthy UI.",
    idea:
      "Lumina Bank is a digital-banking interface: people should check balances, follow transactions, and feel safe handling money on the web.",
    details: [
      "Built the frontend only in React.js for a fintech / digital bank product.",
      "Designed screens around trust: clear numbers, calm layout, and easy scanning of accounts and activity.",
      "Focused on responsive UI so the banking experience stays readable on phone and desktop.",
      "Structured reusable components for cards, balances, and transaction lists.",
    ],
    tags: ["React.js", "Fintech", "Frontend"],
    technologies: ["React.js", "JavaScript", "CSS3", "Responsive Design"],
    mock: "web" as const,
  },
  {
    slug: "mediora",
    name: "Mediora",
    type: "Frontend React — Healthcare",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "A React frontend for a medical product — clear healthcare content, calm visuals, and an interface patients can trust.",
    idea:
      "Mediora is a medical-web experience: health information and care journeys should feel simple, accessible, and professional.",
    details: [
      "Built the frontend only in React.js for a medical / healthcare product.",
      "Organized medical content so it stays readable and not overwhelming.",
      "Used a calm visual system suited to healthcare: clarity, spacing, and accessible contrast.",
      "Made the layout fully responsive for patients opening it on mobile.",
    ],
    tags: ["React.js", "Healthcare", "Frontend"],
    technologies: ["React.js", "JavaScript", "CSS3", "Responsive Design", "Accessibility"],
    mock: "web" as const,
  },
  {
    slug: "raknti",
    name: "Raknti",
    type: "Frontend React — Parking / Cars",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "A React app that saves where you parked — so if you forget the spot, you can walk back to your car.",
    idea:
      "Raknti helps drivers remember a parked car. Save the place when you leave the car, then open the app later and find your way back.",
    details: [
      "Built the frontend in React.js around one job: save a parking spot and return to it.",
      "Designed a simple flow: park, save the location, then navigate back when you forget where the car is.",
      "Kept the UI fast and obvious — large actions, little clutter — because people use it while walking.",
      "Focused the product on cars and real-world forgetfulness, not extra features.",
    ],
    tags: ["React.js", "Maps", "Cars"],
    technologies: ["React.js", "JavaScript", "CSS3", "Responsive Design"],
    mock: "ios" as const,
  },
] as const;

export const uxCaseStudies = [
  {
    slug: "artiva",
    name: "Artiva",
    type: "UI/UX Final Project",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Final UI/UX project: end-to-end design for Artiva — from research and flows to high-fidelity screens and an interactive Figma prototype.",
    idea:
      "Artiva is a digital space for discovering and experiencing art. The product should feel gallery-calm, easy to browse, and inspiring enough to make people stay.",
    details: [
      "Led this as the UI/UX final project: research, problem framing, and a clear product direction.",
      "Mapped user journeys for exploring art, viewing collections, and engaging with artists.",
      "Designed wireframes then high-fidelity visual identity and screens in Figma.",
      "Built an interactive prototype covering the core experience from first visit to deeper browsing.",
      "Focused on visual hierarchy, whitespace, and a refined art-forward interface that still stays usable.",
    ],
    technologies: [
      "Figma",
      "User Research",
      "Design Thinking",
      "User Flows",
      "Wireframes",
      "Visual Identity",
      "Prototyping",
    ],
  },
  {
    slug: "qamar-samaya",
    name: "Qamar Samaya",
    type: "Freelance UI/UX Project",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Freelance UI/UX project for Qamar Samaya — brand-led screens, user flows, and a high-fidelity Figma prototype.",
    idea:
      "Qamar Samaya needed a digital identity that feels luminous and personal: a calm, premium interface people trust from the first screen.",
    details: [
      "Designed this as a freelance UI/UX engagement: understanding the brand, then turning it into a usable product experience.",
      "Redesigned the interface around a clearer structure and a stronger brand feel.",
      "Created high-fidelity screens in Figma.",
      "Delivered a refined Brand UI the client could review and hand to development.",
    ],
    technologies: [
      "Figma",
      "Brand UI",
      "Redesign",
    ],
  },
  {
    slug: "flucca-ux",
    name: "Flucca — UI/UX Case Study (Mobile App)",
    type: "UI/UX Case Study",
    year: "2025",
    role: "UI/UX designer",
    description:
      "Led end‑to‑end design: research, personas, user flows, wireframes, high‑fidelity UI, and interactive Figma prototype.",
    idea:
      "Design the Flucca mobile booking experience from research to high-fidelity prototype — so river travel feels simple, trustworthy, and local.",
    details: [
      "Led the full design process: user research, personas, and user flows before any screens.",
      "Mapped the booking journey from discovery to confirmation.",
      "Designed wireframes then high-fidelity mobile screens in Figma.",
      "Built an interactive prototype to test the flow before development.",
    ],
    technologies: ["Figma", "User Research", "Personas", "User Flows", "Wireframes", "Prototyping"],
  },
  {
    slug: "homa",
    name: "Homa — Home Services Website",
    type: "UI/UX Case Study",
    year: "2025",
    role: "UI/UX designer",
    description:
      "Full responsive UI/UX case study: user research, flows, wireframes, high‑fidelity screens, and interactive prototype in Figma.",
    idea:
      "A responsive home-services website that makes booking help at home feel clear, calm, and quick on any device.",
    details: [
      "Ran user research to understand how people look for home services.",
      "Designed user flows for browsing services, requesting help, and contacting providers.",
      "Created wireframes and high-fidelity responsive layouts.",
      "Delivered interactive Figma prototypes for web breakpoints.",
    ],
    technologies: ["Figma", "User Research", "Responsive Design", "Wireframes", "Prototyping"],
  },
  {
    slug: "pingpong",
    name: "PingPong Game",
    type: "UI/UX Case Study",
    year: "2025",
    role: "UI/UX designer",
    description:
      "A playful interaction case study focused on motion, feedback, and clarity.",
    idea:
      "A complete UI/UX for a PingPong mobile game — game flow, visual design, and feedback that feels fun without clutter.",
    details: [
      "Designed the full game flow: start, play, score, and replay.",
      "Created wireframes then a bold visual system for a mobile game.",
      "Focused on motion, feedback, and clarity so every tap feels obvious.",
      "Built interactive prototypes in Figma to show the loop in action.",
    ],
    technologies: ["Figma", "Game UI", "Interaction Design", "Wireframes", "Prototyping"],
  },
  {
    slug: "healthcare",
    name: "HealthCare — AI Doctor Booking Platform",
    type: "UI/UX Project",
    year: "2025",
    role: "UI/UX designer",
    description:
      "UI/UX project designed in Figma with AI — an accessible doctor-booking journey and an AI recommendation flow.",
    idea:
      "A healthcare booking experience where patients find the right doctor faster, with AI helping — and Figma carrying the full interface.",
    details: [
      "Designed this as a UI/UX project in Figma, using AI as part of the design process.",
      "Mapped the appointment journey from symptoms to a confirmed booking.",
      "Designed an AI doctor-recommendation flow that stays clear and trustworthy.",
      "Delivered high-fidelity screens and an interactive prototype in Figma.",
    ],
    technologies: ["Figma", "AI", "AI UX", "Accessibility", "Wireframes", "Prototyping"],
  },
  {
    slug: "thrifting",
    name: "Thrifting — Second‑Hand Fashion Marketplace",
    type: "UI/UX Case Study",
    year: "2025",
    role: "UI/UX designer",
    description:
      "A marketplace UX: filters, trust signals, listing clarity, and conversion-minded UI.",
    idea:
      "A second-hand fashion app where people browse, buy, and sell thrift clothing with a smooth, trustworthy experience.",
    details: [
      "Designed browse, buy, and sell flows for a thrift marketplace.",
      "Worked on filters, listing clarity, and trust signals so used clothing feels safe to purchase.",
      "Kept the interface intuitive so first-time sellers can list without friction.",
      "Delivered high-fidelity mobile UI and interactive prototypes in Figma.",
    ],
    technologies: ["Figma", "Marketplace UX", "Mobile UI", "Wireframes", "Prototyping"],
  },
  {
    slug: "careerverse",
    name: "CareerVerse",
    type: "Product Design Case Study",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Product design case study for CareerVerse — helping people explore careers through a clear, guided digital experience.",
    idea:
      "CareerVerse is a career-exploration product: people should understand paths, compare options, and feel less lost about what to do next.",
    details: [
      "Designed the product experience around career discovery — from first visit to a clearer next step.",
      "Mapped user flows for exploring paths, reading insights, and deciding what to pursue.",
      "Created wireframes then high-fidelity screens in Figma.",
      "Built an interactive prototype so the career journey can be walked through before development.",
    ],
    technologies: ["Figma", "Product Design", "User Flows", "Wireframes", "Prototyping"],
  },
  {
    slug: "timo",
    name: "TIMO App",
    type: "UI/UX Design Case Study",
    year: "2026",
    role: "UI/UX designer",
    description:
      "UI/UX design case study for TIMO — a mobile app experience from flows and wireframes to high-fidelity Figma screens.",
    idea:
      "TIMO is a mobile app that should feel fast, friendly, and obvious — every tap has a job, and nothing gets in the way.",
    details: [
      "Designed the TIMO app as a full UI/UX case study, from structure to visual polish.",
      "Mapped core mobile flows so first-time users can move without guessing.",
      "Created wireframes then high-fidelity app screens in Figma.",
      "Delivered an interactive prototype covering the main product loop.",
    ],
    technologies: ["Figma", "Mobile UI", "User Flows", "Wireframes", "Prototyping"],
  },
  {
    slug: "hawy",
    name: "Hawy — Sports Analysis Platform",
    type: "UI/UX Case Study",
    year: "2026",
    role: "UI/UX designer",
    description:
      "UI/UX for Hawy, a sports analysis platform — match data, insights, and a clear interface for fans and analysts.",
    idea:
      "Hawy helps people read the game: sports analysis should feel visual, fast, and understandable — not buried in tables.",
    details: [
      "Designed a sports analysis platform focused on matches, stats, and readable insights.",
      "Organized dense sports data into screens that stay scannable on mobile and desktop.",
      "Created user flows for following games, checking analysis, and comparing performance.",
      "Delivered wireframes, high-fidelity UI, and an interactive Figma prototype.",
    ],
    technologies: ["Figma", "Dashboard UX", "Sports UI", "Wireframes", "Prototyping"],
  },
] as const;

export const clientCaseStudies = [
  {
    slug: "kurdom",
    name: "Kurdom",
    type: "Freelance Frontend — Real Estate Landing Page",
    year: "2026",
    role: "Frontend developer",
    idea:
      "A conversion-focused landing page for a real-estate company — introduce the brand, show properties, and make it easy to get in touch.",
    details: [
      "Built the frontend only in React.js as a landing page for a real client in real estate.",
      "Structured the page around first impression, property story, and a clear call to contact.",
      "Kept the layout premium and readable on phone and desktop.",
      "Delivered a frontend-only build — no custom backend — ready for a real-estate brand to go live.",
    ],
    technologies: ["React.js", "JavaScript", "CSS3", "Landing Page", "Responsive Design"],
    highlight:
      "Frontend-only React landing page for a real-estate company — clear property story and a conversion-focused layout.",
  },
  {
    slug: "mada-elaqaria",
    name: "Mada ElAqaria",
    type: "Freelance Frontend — Real Estate Landing Page",
    year: "2026",
    role: "Frontend developer",
    idea:
      "A landing page for Mada ElAqaria — a real-estate brand that needs a premium first screen, project highlights, and an easy way to reach the company.",
    details: [
      "Built a frontend-only React landing page for a real-estate company.",
      "Designed sections for brand intro, projects, trust, and contact.",
      "Focused on a polished, property-market look that still loads cleanly on mobile.",
      "Shipped as a landing page for a real client — presentation and conversion, not a full CMS.",
    ],
    technologies: ["React.js", "JavaScript", "CSS3", "Landing Page", "Responsive Design"],
    highlight:
      "Frontend React landing page for a real-estate brand — projects, trust, and contact on every screen.",
  },
] as const;

export type OwnProject = {
  slug: string;
  name: string;
  type: string;
  year: string;
  role: string;
  idea: string;
  details: readonly string[];
  technologies: readonly string[];
  highlight?: string;
  description?: string;
};

export const ownProjects: readonly OwnProject[] = [
  ...personalProjects,
  ...uxCaseStudies,
  ...clientCaseStudies,
];

export function getOwnProject(slug: string) {
  return ownProjects.find((p) => p.slug === slug);
}

export const techStack = {
  "Frontend Languages": ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Sass"],
  "Frameworks/Libraries": ["React.js", "Next.js", "React Native", "Express.js"],
  Styling: ["Tailwind CSS", "Bootstrap 5", "Material UI", "Responsive Design"],
  "UI/UX & Visual Identity": [
    "User Research",
    "Interaction Design",
    "Design Systems",
    "UX Writing",
    "Usability Testing",
    "Modern Brand Styling",
    "Figma Prototyping",
  ],
  Backend: ["Node.js", "PHP", "RESTful APIs", "JWT Authentication"],
  "Cross‑Platform": ["React Native", "Flutter", "Dart"],
  Databases: ["MongoDB", "SQL"],
  "Cloud & Platforms": ["Firebase", "AWS", "Azure", "Google Cloud"],
  "Tools & Version Control": ["Git", "GitHub"],
  Fundamentals: ["Network Fundamentals", "Operating Systems & Linux", "Data Structures & Algorithms"],
} as const;

export const skillBubbles = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Material UI",
  "Node.js",
  "Express",
  "REST APIs",
  "JWT",
  "MongoDB",
  "SQL",
  "Flutter",
  "Dart",
  "Figma",
  "UX Research",
  "Usability Testing",
] as const;

export const education = [
  {
    period: "2019 – 2023",
    title: "Bachelor of Commerce — Accounting (Good Grade)",
    org: "Faculty of Commerce (English Section), Aswan University",
  },
] as const;

export type ClientReview = {
  quote: string;
  name: string;
  platform: string;
  project?: string;
};

export const clientReviews: readonly ClientReview[] = [
  {
    quote:
      "ممتازة شغل ممتاز في التصميم. حسب شغلي مع مصممين في خمسات تعتبر أفضلهم",
    name: "Saleh A",
    platform: "Khamsat",
  },
  {
    quote:
      "متعاونة جداً من ألطف الناس اللي تعاملت معاهم، تفهم عليك بسرعة وتشتغل معاك بذمة وضمير وتخلّص لك الشغل اللي تبيه بسرعة. شاكرة لك وإنسانة مبدعة جداً",
    name: "Amera A",
    platform: "Khamsat",
  },
  {
    quote: "مجتهدة، عمل قوي سريع، تصميم ممتاز",
    name: "Mohamad I",
    platform: "Khamsat",
  },
  {
    quote: "شكراً لك أروى، عندها ذوق بالتصميم وعندها صبر. بوصي التعامل معها",
    name: "Anas K",
    platform: "Khamsat",
  },
  {
    quote:
      "شكراً لك على العمل الأكثر من رائع وعلى جودة الخدمة وتسليم قبل الوقت المتفق عليه، وبإذن الله في تعامل لنا مرة ثانية",
    name: "براء ع.",
    platform: "Khamsat",
  },
  {
    quote:
      "كانت تجربة العمل مع الأستاذة أروى ممتازة. تعاملها راقٍ، وفهمت المطلوب بدقة، وسلمت الصفحة بشكل احترافي ومتجاوبة مع جميع الأجهزة. عندها صبر كبير وتجاوب سريع، وما قصّرت بأي تعديل طلبته. أنصح بالتعامل معها بشدة، وإن شاء الله مش آخر مرة. شكراً أروى!",
    name: "محمد الحسن س.",
    platform: "Khamsat",
  },
  {
    quote:
      "والله العظيم ممتازة جداً وأداؤها احترافي جداً، أنصح بالتعامل معها بقوة وما راح يكون أول تعامل",
    name: "Kafaa A",
    platform: "Khamsat",
  },
  {
    quote: "عمل ممتاز ورائع",
    name: "Dream S",
    platform: "Khamsat",
  },
  {
    quote: "رائع جداً، سرعة في التواصل والتعامل والتسليم",
    name: "مصطفى م.",
    platform: "Mostaql",
  },
];

