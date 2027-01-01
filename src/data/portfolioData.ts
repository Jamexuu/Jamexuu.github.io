import type { Project, TechCategory, LearningItem, TimelineMilestone, SocialLink } from '../types/portfolio';

export const personalInfo = {
  name: "James Francis L. Mercado",
  preferredName: "James",
  handle: "Jamexuu",
  role: "Student Software Engineer",
  educationBadge: "BSIT, PUP Sto. Tomas",
  location: "Batangas, Philippines",
  headline: "Information Technology undergraduate at PUP Sto. Tomas. Focused on backend architecture, relational database design, and web and app development.",
  bio: [
    "I started programming in senior high school with basic algorithmic exercises and became interested in how applications store and move data reliably.",
    "Most of my work focuses on what runs behind the interface: relational database schemas, entity relationships, and predictable API endpoints.",
    "I prioritize readable code, normalized data models, and learning core fundamentals before adding abstractions."
  ],
  collaborationStatus: "Open to internship opportunities, technical discussions, and backend software engineering projects."
};

export const projects: Project[] = [
  {
    id: "pharmadali",
    number: "01",
    title: "PharmaDali",
    category: "Multi-Platform Pharmacy Management System",
    role: "Lead Developer",
    period: "2026 - Present",
    description: "Undergraduate capstone system powering web and mobile applications for customers, pharmacists, and admins, with automated stockout risk prediction and inventory operations.",
    techStack: ["Laravel", "React", "React Native", "MySQL", "Gemini AI API", "Firebase (FCM)", "Docker", "VPS", "REST API"],
    contributions: [
      "Led overall system development and built the Laravel backend service layer with unified RESTful APIs for web and mobile clients",
      "Built customer and pharmacist mobile applications in React Native with role-specific workflows and inventory screens",
      "Integrated the Gemini AI API alongside Firebase Cloud Messaging (FCM) for order and inventory push notifications",
      "Containerized the application stack with Docker and managed deployment on a cloud VPS"
    ],
    githubUrl: "https://github.com/PharmaDali/PharmaDali",
    liveUrl: "https://pharmadali.com"
  },
  {
    id: "inai",
    number: "02",
    title: "Inai",
    category: "Personal Project · Mobile Health Tracker",
    role: "Solo Developer",
    period: "2026 - Present",
    description: "Offline-first React Native app built for my mom to manage daily maintenance medications, track blood pressure and blood sugar readings, and export history logs for doctor visits.",
    techStack: ["React Native", "Expo", "TypeScript", "SQLite", "Zustand", "NativeWind", "Notifee"],
    contributions: [
      "Designed a local SQLite schema and layered repository/service architecture for medications, schedules, dose logs, vitals, and meal records",
      "Built a senior-friendly mobile interface with grouped daily schedules, one-tap dose logging, pill inventory tracking, and high-contrast typography",
      "Implemented scheduled local notifications with Notifee for medication time slots, blood pressure checks, and blood sugar reminders",
      "Added timestamped PDF report generation and sharing so medication and vital history can be brought directly to doctor appointments"
    ],
    githubUrl: "https://github.com/Jamexuu/Inai"
  },
  {
    id: "faker-medicine",
    number: "03",
    title: "Faker Medicine",
    category: "Open-Source PHP Package · FakerPHP Provider",
    role: "Author & Maintainer",
    period: "2026 - Present",
    description: "Framework-agnostic FakerPHP provider with zero-config Laravel auto-discovery, published on Packagist for generating realistic, clinically coherent, and legally safe medicine and pharmacy inventory test data.",
    techStack: ["PHP", "Laravel", "FakerPHP", "Composer", "Laravel Pint", "GitHub Actions"],
    contributions: [
      "Curated 81 INN generic medicines with clinically coherent presentations matching dosage form, strength, route of administration, packaging, WHO ATC code, storage conditions, and OTC/Rx classification",
      "Generated legally safe fictional brand names, manufacturers, and valid synthetic GS1 internal-use EAN-13 barcodes (2xx prefix) to avoid trademark or retail collisions",
      "Built pharmacy inventory helpers for batch/lot numbers, SKUs, unit pricing, and valid, near-expiry, or expired date states for testing expiry alerts",
      "Added zero-config Laravel package auto-discovery for fake() and Eloquent factories, published on Packagist with automated CI test and lint workflows"
    ],
    githubUrl: "https://github.com/Jamexuu/faker-medicine",
    liveUrl: "https://packagist.org/packages/jamexuu/faker-medicine"
  },
  {
    id: "easybuy",
    number: "04",
    title: "EasyBuy (EasyBuy-x-PackIT)",
    category: "E-Commerce & System Integration",
    role: "Fullstack Developer, Integration Architect",
    period: "2025",
    description: "Third-year e-commerce ordering platform built in a two-group collaboration to exchange validated order and fulfillment data with the PackIT packaging service.",
    techStack: ["PHP", "MySQL", "JavaScript", "REST API", "Bootstrap CSS", "Git"],
    contributions: [
      "Built the EasyBuy web platform in PHP, MySQL, and JavaScript, covering product catalogs, cart state, and checkout flows",
      "Designed the relational MySQL schema for order processing, inventory items, and transactional states",
      "Defined and implemented REST API integration contracts to pass validated customer orders to PackIT",
      "Coordinated cross-team Git workflows across 780+ commits to keep order statuses synchronized"
    ],
    githubUrl: "https://github.com/Jamexuu/EasyBuy-x-PackIT"
  },
  {
    id: "papernest",
    number: "05",
    title: "Papernest",
    category: "Python / Flask Web System",
    role: "Backend & Database Developer",
    period: "2024",
    description: "Second-year Object-Oriented Programming (OOP) web application for managing academic paper submissions, structured forms, and centralized records.",
    techStack: ["Python", "Flask", "MySQL", "Relational Schemas", "REST Routes"],
    contributions: [
      "Built modular Flask route controllers and relational database connection utilities",
      "Implemented schema views and server-side form validation for academic document submissions",
      "Structured normalized MySQL tables for storing and querying paper records"
    ],
    githubUrl: "https://github.com/abigailcbarrion/Papernest"
  }
];

export const techStackData: TechCategory[] = [
  {
    title: "Backend & Integration",
    description: "Server-side languages, frameworks, databases, and service integrations used for business logic and data persistence.",
    technologies: [
      { name: "Laravel", note: "REST APIs, MVC, Eloquent ORM, auth middleware, migrations" },
      { name: "PHP", note: "Server-side logic, session handling, script automation" },
      { name: "MySQL", note: "Relational schema design, indexes, foreign keys, normalization" },
      { name: "Firebase", note: "Cloud Messaging (FCM), Firestore, Auth, real-time sync" },
      { name: "Python / Flask", note: "Web routes, backend utilities, data schemas, forms" },
      { name: "REST APIs", note: "Endpoint routing, HTTP status codes, JSON contracts" },
      { name: "Java", note: "Object-oriented programming, data structures, JDBC" },
      { name: "Gemini AI API", note: "LLM endpoint integration and structured prompts" },
      { name: "System Integration", note: "Inter-system API contracts and cross-service data sync" }
    ]
  },
  {
    title: "Frontend",
    description: "Client-side languages and frameworks used to build web and mobile interfaces.",
    technologies: [
      { name: "TypeScript", note: "Type safety, API payload definitions, interfaces" },
      { name: "React", note: "Component hierarchy, hooks, API data fetching" },
      { name: "React Native", note: "Mobile client interfaces consuming backend APIs" },
      { name: "JavaScript (ES6+)", note: "Async/await, Fetch API, data transformations" },
      { name: "Tailwind CSS", note: "Responsive layouts, utility styling, UI states" },
      { name: "Bootstrap CSS", note: "Grid layouts, responsive components, utility classes" }
    ]
  },
  {
    title: "Infrastructure & Tooling",
    description: "Containerization, server deployment, version control, and workflow tools applied across coursework and team builds.",
    technologies: [
      { name: "Docker", note: "Containerizing local development stacks and production services" },
      { name: "VPS", note: "Deploying and managing Linux cloud servers for production web services" },
      { name: "Git & GitHub", note: "Branching workflows, pull requests, multi-contributor history" },
      { name: "Postman", note: "API testing, request collections, and endpoint verification" },
      { name: "Figma", note: "UI wireframing, layout prototyping, and design handoff" },
      { name: "Antigravity", note: "Agentic development environment for coding, debugging, and project workflows" },
      { name: "Claude", note: "AI coding assistant for code review, architecture exploration, and debugging" }
    ]
  }
];

export const learningItems: LearningItem[] = [
  {
    topic: "Clean Backend Architecture & Design Patterns",
    context: "Studying service-repository patterns and domain separation in Laravel to decouple business logic from HTTP controllers.",
    status: "Active Exploration"
  },
  {
    topic: "Relational Database Indexing & Query Profiling",
    context: "Reading MySQL execution plans (EXPLAIN), B-Tree indexes, and query patterns to keep reads fast as tables grow.",
    status: "Active Exploration"
  },
  {
    topic: "Strict API Contracts & Type Synchronization",
    context: "Validating backend request and response payloads against TypeScript client types to catch contract mismatches early.",
    status: "In Progress"
  },
  {
    topic: "Containerized Environments with Docker",
    context: "Building reproducible multi-container setups (Nginx, PHP-FPM, MySQL, phpMyAdmin) for local development.",
    status: "Up Next"
  }
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    year: "2023 - Present",
    title: "Bachelor of Science in Information Technology",
    institution: "Polytechnic University of the Philippines – Sto. Tomas (PUP Sto. Tomas)",
    description: "Coursework in backend software engineering, relational database systems, web applications, and multi-group system integration.",
    badge: "Current"
  },
  {
    year: "2022 - 2023",
    title: "Senior High School (TVL-ICT Strand)",
    institution: "La Consolacion College Tanauan",
    description: "Graduated with honors in technical vocational studies, covering programming logic, algorithms, and early software projects.",
    badge: "Academic"
  },
  {
    year: "2021",
    title: "First Steps into Programming",
    institution: "Independent Learning",
    description: 'Wrote my first "Hello World" program in C++, which started my interest in computer logic, memory, and how software works.',
    badge: "Origin"
  }
];

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    url: "mailto:jamesfrancislmercado@gmail.com",
    handle: "jamesfrancislmercado@gmail.com",
    type: "email"
  },
  {
    label: "GitHub",
    url: "https://github.com/Jamexuu",
    handle: "github.com/Jamexuu",
    type: "github"
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/james-francis-mercado/",
    handle: "in/james-francis-mercado",
    type: "linkedin"
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/jamesfrancis.mercado22",
    handle: "jamesfrancis.mercado22",
    type: "facebook"
  }
];

const projectTechNotes: Record<string, string> = {
  "REST API": "Endpoint routing, HTTP status codes, JSON contracts",
  "Firebase (FCM)": "Cloud Messaging for order and inventory push notifications",
  "JavaScript": "Async/await, Fetch API, DOM state, data transformations",
  "Git": "Branching workflows, pull requests, multi-contributor history",
  "Python": "Backend utilities, web controllers, scripting",
  "Flask": "Modular route controllers, server-side validation, templates",
  "Expo": "Managed React Native toolchain, builds, and native modules",
  "SQLite": "Embedded local relational storage for offline-first mobile data",
  "Zustand": "Lightweight client state management for React Native",
  "NativeWind": "Tailwind CSS utility styling for React Native interfaces",
  "Notifee": "Scheduled local notifications and reminders on mobile devices",
  "FakerPHP": "Extensible PHP library for generating structured fake test data",
  "Composer": "PHP dependency management, PSR-4 autoloading, and Packagist publishing",
  "Laravel Pint": "Zero-config PHP code style fixer for consistent formatting",
  "GitHub Actions": "Automated CI workflows for test suites and linting",
  "Relational Schemas": "Normalized tables, foreign keys, and entity relationships",
  "REST Routes": "Resource-oriented HTTP route handlers and JSON responses"
};

const techNoteMap: Record<string, string> = {
  ...projectTechNotes,
  ...Object.fromEntries(
    techStackData.flatMap((category) =>
      category.technologies
        .filter((tech): tech is { name: string; note: string } => Boolean(tech.note))
        .map((tech) => [tech.name, tech.note])
    )
  )
};

export function getTechNote(name: string): string | undefined {
  return techNoteMap[name];
}
