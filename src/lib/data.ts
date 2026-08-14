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
    type: "Freelance UI/UX — Makeup Salon App",
    highlight:
      "Makeup salon app — book at the salon, home makeup artist, or product delivery to home or salon.",
    tags: ["Figma", "Mobile UI", "Booking", "Beauty"],
    href: "/projects/qamar-samaya",
    mock: "ios" as const,
  },
  {
    name: "Magdi Yacoub Foundation Website",
    type: "Healthcare Institution — Team Project",
    highlight:
      "2025 team front website for Magdi Yacoub Foundation — responsive, accessible design with donation and volunteer flows.",
    tags: ["React.js", "Tailwind CSS", "Accessibility", "Responsive Design"],
    href: "/projects/magdi-yacoub",
    mock: "web" as const,
  },
  {
    name: "Service Provider Platform (Khaylak)",
    type: "Freelance Project",
    highlight:
      "2025 freelance service provider platform with JWT auth, service catalog, and mobile + SEO optimization.",
    tags: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT", "Tailwind CSS"],
    href: "/projects/khaylak",
    mock: "web" as const,
  },
  {
    name: "Kafaa ElMetmiza Website",
    type: "Freelance Project",
    highlight:
      "2025 freelance business website — responsive layout, interactive UI, contact forms, and social integration.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    href: "/projects/kafaa-elmetmiza",
    mock: "web" as const,
  },
  {
    name: "Masftco",
    type: "Freelance Full-Stack Project",
    highlight:
      "2026 MERN business app — React frontend, secure Node/Express API, MongoDB schema, and Redux.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux"],
    href: "/projects/masftco",
    mock: "web" as const,
  },
  {
    name: "TAM ALARABIYA",
    type: "Full-Stack E-commerce Project",
    highlight:
      "2026 full-stack e-commerce — product catalog, inventory, orders, and live production deployment.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    href: "/projects/tam-alarabiya",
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
      "Nile boat booking platform for river transportation — web and mobile with MERN, React Native, JWT, and Agile delivery.",
    idea:
      "A comprehensive digital solution for Nile boat booking and river transportation — discover, book, and manage trips from web or mobile.",
    details: [
      "Developed a comprehensive digital solution using a modern technology stack for a Nile boat booking platform for river transportation.",
      "Implemented responsive design for web and mobile platforms using React.js for the frontend and React Native for the mobile application.",
      "Integrated database management with MongoDB and user authentication using JWT tokens.",
      "Built a robust backend API using Node.js and the Express.js framework.",
      "Applied modern styling with Tailwind CSS for a responsive and attractive user interface.",
      "Applied Agile methodology throughout the development process.",
    ],
    tags: ["React.js", "React Native", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    technologies: [
      "React.js",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT (JSON Web Tokens)",
      "Tailwind CSS",
      "Agile",
    ],
    mock: "ios" as const,
  },
  {
    slug: "lumina-bank",
    name: "Lumina Bank",
    type: "Frontend — Fintech SPA",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "Digital-bank SPA in React 19 + TypeScript + Tailwind — Supabase waitlist and GitHub Pages deploy.",
    idea:
      "A single-page application that presents a digital bank: clear product story, wallet/sections, and a waitlist so people can join early.",
    details: [
      "Built the frontend as a React 19 + TypeScript SPA with Vite 8 for fast local development and production builds.",
      "Used React Router 7 for navigation across Home, Sign-in, and Login routes.",
      "Styled the UI with Tailwind CSS v4 and Lucide React icons for a clean fintech look.",
      "Connected a Supabase-backed waitlist (email, name) on PostgreSQL via migrations.",
      "Deployed with GitHub Pages and automated build/deploy through GitHub Actions.",
      "Structured the app with pages, section components (Navbar, Footer, Hero, Wallet, …), lib helpers, and animation hooks (useReveal, useTilt).",
    ],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router 7",
      "Tailwind CSS v4",
      "Lucide React",
      "Supabase",
      "PostgreSQL",
      "GitHub Pages",
      "GitHub Actions",
    ],
    liveUrl: "https://lumina-gamma-ebon.vercel.app/",
    mock: "web" as const,
  },
  {
    slug: "mediora",
    name: "Mediora",
    type: "Frontend — Healthcare Marketing Website",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "Marketing website for a hospital & clinic management platform — React 19, TypeScript, Tailwind, deployed on Vercel.",
    idea:
      "Mediora is a marketing site for a medical management platform — not a full patient backend, but a professional front that introduces booking, EHR, billing, analytics, telemedicine, and department management to attract hospitals and clinics.",
    details: [
      "Built a multi-page marketing website covering Home (stats + testimonials), Features, Solutions (hospitals, clinics, urgent care), Departments, Doctors, Pricing, Blog (list + article), Contact/demo booking, and Sign In / Sign Up.",
      "Positioned the product as one platform for appointments, EHR, billing & insurance, analytics, telemedicine, and doctor/department management.",
      "Used React 19 + TypeScript + Vite 8 with React Router 7 for SPA routing, Tailwind CSS 4 for styling, and Lucide React for icons.",
      "Added lazy-loaded pages, scroll reveal animations, and full responsive layout for mobile and desktop.",
      "Shipped AI-generated imagery under public/images/ and configured Vercel deploy with vercel.json SPA routing; Supabase is ready in dependencies for later integration.",
    ],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Healthcare"],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router 7",
      "Tailwind CSS 4",
      "Lucide React",
      "Vercel",
      "GitHub",
      "Supabase",
      "Lazy Loading",
      "Responsive Design",
    ],
    liveUrl: "https://mediora-weld.vercel.app/",
    mock: "web" as const,
  },
  {
    slug: "raknti",
    name: "Raknti (رُكنَتي)",
    type: "Frontend React — Parking / Cars",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "Smart web app that saves where you parked — live GPS map, walking route, and offline-friendly compass.",
    idea:
      "رُكنَتي solves “where did I park?” in crowded streets and garages: one tap saves the real place name, then the map, route, and compass guide you back to the car.",
    details: [
      "One-tap parking save with live GPS tracking, first-run location permission screen, and clear Arabic messages for denied permission, weak signal, or offline — with iOS/Android enable steps.",
      "Saves the spot by real Arabic place name (street / mosque / shop / bank via Nominatim reverse geocoding), not raw coordinates, plus exact time.",
      "Interactive OpenStreetMap via Leaflet: pulsing blue “you are here,” glowing green car pin, drawn walking path with real meters and walk time.",
      "Live compass arrow that points to the car and rotates with DeviceOrientation — works without internet, ideal for garages.",
      "Optional note per stop (e.g. floor B5), permanent parking history in localStorage (name, time, note) until the user clears it with confirm.",
      "Full Arabic RTL dark glassmorphism UI (mint on deep navy), Cairo font, responsive for phone and desktop; built with React 19, Tailwind v4, Vite 8 + HTTPS for mobile GPS, deployed on Netlify.",
    ],
    tags: ["React 19", "Leaflet", "Geolocation", "Tailwind CSS", "RTL"],
    technologies: [
      "React 19",
      "Tailwind CSS v4",
      "Vite 8",
      "Leaflet",
      "react-leaflet",
      "OpenStreetMap",
      "Nominatim API",
      "Geolocation API",
      "DeviceOrientation",
      "localStorage",
      "Cairo Font",
      "Netlify",
    ],
    mock: "ios" as const,
  },
  {
    slug: "veloura",
    name: "Veloura Commerce",
    type: "Frontend — E-commerce Dashboard Demo",
    year: "2026",
    role: "Frontend developer",
    highlight:
      "Dark premium Commerce OS dashboard demo — AI merchandising, orders, analytics, and inventory with mock data.",
    idea:
      "Veloura is a design-demo Commerce OS for a luxury boutique store: one dark premium dashboard to run AI recommendations, orders, analytics, inventory, settings, and help — UI interactions work; data is mock, not a live backend.",
    details: [
      "Built a full dashboard experience for Veloura Boutique (owner: Arwa Salah) with Overview KPIs, revenue chart, channel mix, inventory health, and recent orders.",
      "Designed AI Merchandising recommendations with Accept/Dismiss, confidence bars, and category filters — plus Orders table with search, filters, and a detail side panel across Web, App, and Boutique channels.",
      "Added Analytics (charts, top products, regions, funnels), Inventory grid/list with stock status and add-product flow, Settings (store, channels, notifications, billing, security, team), Help Center, and a Design System showcase.",
      "Shipped polish: responsive sidebar/topbar, ⌘K command palette, notifications, profile menu, create-order modal, custom selects, initial avatars, and emerald + orange dark theme tokens.",
      "Stack: React 19, TypeScript, Vite 8, Framer Motion, Lucide, CSS custom properties, Manrope + Instrument Serif, mockData + custom hooks, and hand-built SVG charts.",
    ],
    tags: ["React 19", "TypeScript", "Framer Motion", "Dashboard", "E-commerce"],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "Framer Motion",
      "Lucide React",
      "CSS Custom Properties",
      "Manrope",
      "Instrument Serif",
      "Mock Data",
      "SVG Charts",
      "Oxlint",
    ],
    liveUrl: "https://veloura-sigma-woad.vercel.app/",
    mock: "web" as const,
  },
] as const;

export const uxCaseStudies = [
  {
    slug: "artiva",
    name: "Artiva — Art Marketplace",
    type: "UI/UX Final Project",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Final UI/UX case study for Artiva — a trusted art marketplace connecting artists with collectors.",
    idea:
      "Artiva is a specialized online art marketplace that connects artists with collectors and enthusiasts in a secure, professional environment — artists showcase and sell; buyers discover authentic, high-quality pieces through a seamless digital experience.",
    details: [
      "Problem: artists struggle to reach the right audience beyond social media, while buyers find it hard to discover authentic art in a trusted marketplace — gaps in visibility, trust, and accessibility.",
      "Solution: a trusted digital marketplace where artists showcase and sell artwork and buyers discover and purchase authentic art securely.",
      "Followed Design Thinking: Empathize → Define → Ideate → Design → Test.",
      "Mapped a Business Model Canvas covering value for artists (audience, commissions, portfolio) and collectors (discovery, Make Offer, secure purchase), plus segments, channels (web/app, social, email), and key partners (payments, shipping, cloud).",
      "Designed a gallery-calm premium identity (burgundy, cream, gold accents) and high-fidelity Figma screens with an interactive prototype for the full marketplace journey.",
    ],
    technologies: [
      "Figma",
      "Design Thinking",
      "User Research",
      "Business Model Canvas",
      "User Flows",
      "Wireframes",
      "Visual Identity",
      "Marketplace UX",
      "Prototyping",
    ],
  },
  {
    slug: "qamar-samaya",
    name: "Qamar Samaya",
    type: "Freelance UI/UX — Makeup Salon App",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Freelance UI/UX for a makeup salon app — salon booking, home artist visits, and product delivery to home or salon.",
    idea:
      "Qamar Samaya is a makeup salon app: book an appointment at the salon, request a makeup artist at home, or get products delivered to home or the salon — clear, calm, and premium from the first screen.",
    details: [
      "Designed a mobile experience for a makeup salon brand covering services and products.",
      "Mapped core journeys: book at the salon, book a makeup artist for a home visit, and order product delivery to home or salon.",
      "Structured discovery, booking, delivery, and confirmation so every path feels simple and trustworthy.",
      "Delivered brand-led high-fidelity screens and an interactive prototype in Figma.",
    ],
    technologies: [
      "Figma",
      "Mobile UI",
      "Booking UX",
      "User Flows",
      "Brand UI",
      "Prototyping",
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
    type: "Game UI Design",
    year: "2025",
    role: "UI designer",
    description:
      "Game UI for a PingPong mobile game — clear, playful screens for start, play, score, and replay.",
    idea:
      "Design the interface of a PingPong mobile game so play feels instant and readable: start, score, and replay without clutter — playful clarity first.",
    details: [
      "Designed start, in-game, and result screens with bold visual feedback for hits and points.",
      "Goal: make the PingPong experience feel fun and obvious — every screen supports play, score, and replay.",
      "Built a simple visual system that stays readable during fast play.",
      "Delivered high-fidelity game screens and a light interactive prototype in Figma.",
    ],
    technologies: ["Figma", "Game UI", "Visual Design", "Interaction Design", "Prototyping"],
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
    name: "Oldora — Thrifting Marketplace",
    type: "UI/UX Case Study",
    year: "2025",
    role: "UI/UX designer",
    description:
      "UI/UX case study for Oldora — a playful thrifting app for unique second-hand fashion and sustainable shopping.",
    idea:
      "Oldora is a thrifting marketplace for sustainable / slow fashion: find unique pieces at fair prices without the stress of brand markups — warm yellow, green, and coral visuals with a friendly turtle mark for slow fashion.",
    details: [
      "Defined the problem around hard-to-find unique clothes at fair prices and the need for sustainable fashion.",
      "Built persona Layla (20, student who loves fashion & the planet), empathy map, and competitive analysis vs Depop and Vinted.",
      "Mapped information architecture from sign-in → search → product → purchase, then low-fi wireframes to high-fi mobile screens.",
      "Designed splash, home with category scroll, product details with Buy Now, and search/filter by size, color, and price.",
      "Delivered a playful visual system (warm yellow #FAC031, green, coral), rounded UI, product cards, and interactive Figma prototypes.",
    ],
    technologies: [
      "Figma",
      "User Research",
      "Personas",
      "Competitive Analysis",
      "Information Architecture",
      "Wireframes",
      "Marketplace UX",
      "Mobile UI",
      "Prototyping",
    ],
  },
  {
    slug: "careerverse",
    name: "CareerVerse",
    type: "Product Design Case Study",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Product design for CareerVerse — AI-powered career simulations so you experience a future career before you choose it.",
    idea:
      "CareerVerse lets learners experience a future career before choosing it: AI-powered simulations with hands-on tasks, personalized feedback, and intelligent career guidance — not just reading about jobs.",
    details: [
      "Designed a SaaS-style product experience around the promise: experience your future career before you choose it.",
      "Mapped flows for starting free simulations (e.g. UX Designer), continuing learning on mobile, and reviewing AI career match scores.",
      "Crafted the marketing/hero story: simulations, AI feedback, career matches (UX Designer, Product Manager, UI Designer, Frontend Developer), and social proof (learners, simulations, satisfaction, partner universities).",
      "Covered web dashboard + mobile continue-learning surfaces, with clear CTAs (Start free / Begin Free Simulation) and sections for How it works, Careers, Pricing, and Universities.",
      "Delivered high-fidelity Figma screens and interactive prototypes for the CareerVerse product design case study.",
    ],
    technologies: [
      "Figma",
      "Product Design",
      "AI UX",
      "User Flows",
      "Wireframes",
      "Prototyping",
      "Web UI",
      "Mobile UI",
    ],
  },
  {
    slug: "timo",
    name: "TIMO App",
    type: "UI/UX Product Design Case Study",
    year: "2026",
    role: "UI/UX designer",
    description:
      "Product design case study for TIMO — Earn Your Time: balance commitments and personal reward time.",
    idea:
      "TIMO is a time & productivity app with a different promise: Earn Your Time. Finish focus on study, work, or home — then unlock reward time for gaming, gym, rest, or family. Rest isn’t the enemy of productivity; it’s the reward for effort.",
    details: [
      "Framed the problem: people lose energizing personal time and feel guilt for resting — a clash between productivity and personal time.",
      "Ran research through casual conversations, app review analysis, and an informal survey — insights on unclear rewards, complex productivity apps, guilt, and real-reward gamification.",
      "Built personas (Omar — student; Sara — student + part-time; Mona — working parent; Youssef — employee) and compared TIMO with Forest, Habitica, and Todoist.",
      "Defined the USP: TIMO doesn’t just manage time — it helps you earn time for what matters, via Commitment → Focus → Earn → Reward → Balance.",
      "Designed the product loop in Figma: set commitments (Study, Work, Home, Other), run a Focus Session, earn time, then spend it on preferred activities.",
      "Delivered a full Product Design case study path: Problem → Research → Insights → Opportunity → Concept → UX/UI → Solution.",
    ],
    technologies: [
      "Figma",
      "User Research",
      "Personas",
      "Competitive Analysis",
      "User Flows",
      "Wireframes",
      "Prototyping",
      "Mobile UI",
    ],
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
    slug: "magdi-yacoub",
    name: "Magdi Yacoub Foundation Website",
    type: "Healthcare Institution — Team Project",
    year: "2025",
    role: "Frontend developer (team)",
    idea:
      "A front website for Magdi Yacoub Foundation — clear healthcare content, donation support, and volunteer registration for patients and supporters.",
    details: [
      "Developed a comprehensive front website for Magdi Yacoub Foundation with my team.",
      "Implemented responsive design with a focus on accessibility and user experience.",
      "Integrated donation system and volunteer registration functionality.",
      "Optimized the site for healthcare content management and patient information display.",
    ],
    technologies: ["React.js", "Tailwind CSS", "Accessibility", "Responsive Design"],
    highlight:
      "2025 team front website — responsive, accessible design with donation and volunteer flows.",
  },
  {
    slug: "khaylak",
    name: "Service Provider Platform (Khaylak)",
    type: "Freelance Project",
    year: "2025",
    role: "Full-stack developer",
    idea:
      "A complete service provider platform — manage services, users, and a catalog that works well on mobile and stays discoverable for SEO.",
    details: [
      "Built a complete service provider platform with a comprehensive service management system.",
      "Implemented user management with JWT authentication and service catalog systems.",
      "Optimized for mobile responsiveness and SEO.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JWT",
      "Tailwind CSS",
    ],
    highlight:
      "2025 freelance service provider platform with JWT auth, service catalog, and mobile + SEO optimization.",
  },
  {
    slug: "kafaa-elmetmiza",
    name: "Kafaa ElMetmiza Website",
    type: "Freelance Project",
    year: "2025",
    role: "Frontend developer",
    idea:
      "A professional business website for Kafaa ElMetmiza — clear presence online with responsive layout, contact, and social links.",
    details: [
      "Designed and developed a professional business website using frontend technologies.",
      "Created a responsive layout with interactive user interface elements.",
      "Implemented contact forms and social media integration using JavaScript.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    highlight:
      "2025 freelance business website — responsive layout, interactive UI, contact forms, and social integration.",
  },
  {
    slug: "masftco",
    name: "Masftco Website",
    type: "Freelance Full-Stack Project",
    year: "2026",
    role: "Full-stack developer",
    idea:
      "A robust full-stack business application on the MERN stack — streamline professional operations with secure auth and scalable data.",
    details: [
      "Developed a robust full-stack business application using the MERN stack to streamline professional operations.",
      "Built a dynamic frontend with React.js and integrated it with a secure Node.js/Express backend API.",
      "Designed and managed a scalable MongoDB database schema to handle complex data structures and user records.",
      "Optimized application performance and implemented secure user authentication and authorization.",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux"],
    highlight:
      "2026 MERN business app — React frontend, secure Node/Express API, MongoDB schema, and Redux.",
    liveUrl: "https://masftco.com/",
  },
  {
    slug: "tam-alarabiya",
    name: "TAM ALARABIYA",
    type: "Full-Stack E-commerce Project",
    year: "2026",
    role: "Full-stack developer",
    idea:
      "A comprehensive full-stack e-commerce solution for retail — dynamic catalog, categories, inventory, and smooth shopping across devices.",
    details: [
      "Developed a comprehensive full-stack e-commerce solution for retail, featuring a dynamic product catalog and category management.",
      "Built a responsive and high-performance frontend using React.js to provide a seamless shopping experience across all devices.",
      "Engineered a secure backend architecture using Node.js and Express to handle data flow and server-side logic.",
      "Integrated a scalable MongoDB database to manage product inventory, user data, and order processing efficiently.",
      "Deployed and managed the application on a live production server, ensuring high availability and optimized performance.",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    highlight:
      "2026 full-stack e-commerce — product catalog, inventory, orders, and live production deployment.",
    liveUrl: "https://tamarabiya.com/",
  },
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
    liveUrl: "https://kurdm.com.sa/",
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
    liveUrl: "https://real-estate-4-nine.vercel.app/pages/index.html",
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
  liveUrl?: string;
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
  "Design Tools": [
    "Figma",
    "FigJam",
    "Adobe XD",
    "Photoshop",
    "Illustrator",
    "InDesign",
    "After Effects",
  ],
  "UI/UX Skills": [
    "User Research",
    "Personas",
    "User Flows",
    "Wireframes",
    "Information Architecture",
    "Interaction Design",
    "Design Thinking",
    "Design Systems",
    "Usability Testing",
    "Competitive Analysis",
    "UX Writing",
    "Prototyping",
    "Visual Identity",
    "Brand UI",
    "Mobile UI",
    "Responsive Design",
  ],
  Backend: ["Node.js", "PHP", "RESTful APIs", "JWT Authentication"],
  "Cross‑Platform": ["React Native", "Flutter", "Dart"],
  Databases: ["MongoDB", "SQL"],
  "Cloud & Platforms": ["Firebase", "AWS", "Azure", "Google Cloud", "Vercel", "Netlify"],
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
  "Figma",
  "FigJam",
  "Adobe XD",
  "Photoshop",
  "Illustrator",
  "User Research",
  "Wireframes",
  "Prototyping",
  "Design Thinking",
  "Personas",
  "User Flows",
  "Usability Testing",
  "Design Systems",
  "Node.js",
  "Express",
  "MongoDB",
  "Flutter",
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

