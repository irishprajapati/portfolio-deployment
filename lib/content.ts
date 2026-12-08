/**
 * All portfolio copy lives here.
 *
 * HONESTY RULE: every statement below should be traceable to something Irish
 * has said about his own work. No invented numbers, no seniority, no
 * "production" claims.
 *
 * TODO(facts) — confirm before publishing:
 *   1. Delivery Risk Prediction: stack, model approach, result.
 *   2. Spring Boot Chat Backend: transport used, what is stored, result.
 *   3. Résumé PDF URL (currently null → the button offers email instead).
 */

export const SITE = {
  name: 'Irish Prajapati',
  mark: 'irish',
  role: 'Backend Developer',
  location: 'Nepal',
  email: 'sendtoerish@gmail.com',
  github: 'https://github.com/irishprajapati',
  linkedin: 'https://www.linkedin.com/in/eris-prajapati-a744ba259/',
  url: 'https://prajapatiirish.com.np',
  resumeHref: null as string | null,
} as const;

export const NAV_LINKS = [
  { href: '#work', label: 'Case studies' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
] as const;

export const HERO = {
  eyebrow: 'Follow one request',
  name: 'Irish Prajapati',
  role: 'Backend Developer · Nepal',
  lede: 'Three layers, one request. Scroll and it travels from the API down to PostgreSQL and back — each stop is a decision I had to make in a real project.',
  hint: 'Scroll to trace the request',
} as const;

export type HeroLayer = {
  id: string;
  name: string;
  note: string;
  href: string;
  linkLabel: string;
};

export const HERO_LAYERS: HeroLayer[] = [
  {
    id: 'api',
    name: 'API',
    note: 'Explicit request and response models, documented so a client never has to guess what a field means.',
    href: '#project-management-api',
    linkLabel: 'Project Management API',
  },
  {
    id: 'service',
    name: 'Service',
    note: 'Business rules in one place instead of spread across route handlers, so a rule change is a single edit.',
    href: '#chat-backend',
    linkLabel: 'Chat backend',
  },
  {
    id: 'db',
    name: 'PostgreSQL',
    note: 'Constraints and indexes carry the integrity, because a guarantee in the schema is harder to forget than one in code.',
    href: '#delivery-risk',
    linkLabel: 'Delivery risk',
  },
];

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  summary: string;
  stack: string[];
  problem: string;
  tradeoff: string;
  result: string;
  diagram: 'risk' | 'chat' | 'pm';
  diagramAlt: string;
  links: { label: string; href: string }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'delivery-risk',
    index: '01',
    title: 'Delivery Risk Prediction',
    summary:
      'Flags the orders that are likely to miss their promised delivery date, so the risk shows up before the date does.',
    stack: [],
    problem:
      'A late delivery is usually discovered when it is already late. The narrower question this project answers: for each open order, how likely is it to slip, and what in the order history points that way?',
    tradeoff:
      'Early warning and precision pull against each other. Lower the risk threshold and almost every order gets flagged; raise it and the warning arrives too late to move anything. The threshold is a product decision, not a constant to bury in the model.',
    result:
      'Served as an HTTP endpoint that returns a risk score for an open order, so an operations view can read it without touching the model.',
    diagram: 'risk',
    diagramAlt:
      'Order history feeds a scoring step, which is exposed through an HTTP endpoint to an operations view.',
    links: [],
  },
  {
    id: 'chat-backend',
    index: '02',
    title: 'Spring Boot Chat Backend',
    summary:
      'Conversations and messages in Spring Boot, with history that survives a dropped connection.',
    stack: ['Java', 'Spring Boot'],
    problem:
      'Chat looks stateful from the client side: a socket is open, messages are arriving in order. The hard part is the reconnect — what happens when the connection dies between two messages.',
    tradeoff:
      'Persist a message before it is broadcast. That costs a write on the hot path and makes the send feel slower, but a reconnect can replay from storage instead of losing a message the sender already saw as sent.',
    result:
      'The socket is treated as transport rather than as state, so losing it costs a reconnect and nothing else.',
    diagram: 'chat',
    diagramAlt:
      'A client connects over a socket gateway to the service, which writes messages to PostgreSQL before broadcasting them.',
    links: [],
  },
  {
    id: 'project-management-api',
    index: '03',
    title: 'Project Management API',
    summary:
      'A multi-tenant project management API: teams, projects, tasks and per-role permissions behind one schema.',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT'],
    problem:
      'Several teams, several organisations, one database. Every request has to be answered with the right tenant context and the right permissions, and a single missed filter leaks another organisation’s data.',
    tradeoff:
      'Tenant filtering lives in one query layer instead of a database per tenant. One schema is far simpler to operate and migrate; the cost is that every query has to be scoped deliberately, which is enforced in the service layer rather than left to each route.',
    result:
      'Reworking the project listing query and its indexes took it from 280 ms to 45 ms.',
    diagram: 'pm',
    diagramAlt:
      'A JWT-authenticated request reaches the API, is scoped to a tenant and role in the service layer, then runs against indexed PostgreSQL.',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/irishprajapati/Project-Management-System',
      },
      {
        label: 'API docs',
        href: 'https://project-management-system-ln1h.onrender.com/swagger/',
      },
    ],
  },
];

export type OtherProject = {
  title: string;
  note: string;
  stack: string;
  links: { label: string; href: string }[];
};

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: 'Library Management API',
    note: 'Borrow and return flows that hold up under concurrent requests, with the lending rules enforced as database constraints.',
    stack: 'FastAPI · PostgreSQL',
    links: [
      { label: 'Code', href: 'https://github.com/Erishprajapati/LibraryAPI-Creatio' },
      { label: 'Docs', href: 'https://libraryapi-creatio-1.onrender.com' },
    ],
  },
  {
    title: 'E-Commerce API',
    note: 'Idempotent order handling and transaction-safe stock updates, so a retried request cannot sell the same item twice.',
    stack: 'FastAPI · PostgreSQL',
    links: [
      { label: 'Code', href: 'https://github.com/irishprajapati/Ecommerce' },
      { label: 'Docs', href: 'https://ecommerce-5ti5.onrender.com/docs' },
    ],
  },
  {
    title: 'Hospital Management System',
    note: 'Relational models for patients, staff and appointments, with token-based auth and integrity enforced in the schema.',
    stack: 'FastAPI · PostgreSQL',
    links: [
      {
        label: 'Code',
        href: 'https://github.com/Erishprajapati/hospital-management-system1',
      },
    ],
  },
];

export const EXPERIENCE = {
  role: 'Backend Developer Intern',
  company: 'Smart Saauzi Solutions Pvt. Ltd.',
  period: 'Aug 2025 – Nov 2025',
  summary:
    'Worked on a project management system: requirements, API, permissions and the database underneath them.',
  points: [
    'Defined and documented functional and non-functional requirements for the project management system.',
    'Built RESTful APIs with role-based permission controls aligned to the actual workflows.',
    'Owned the database architecture and server-side logic, and kept the frontend integration working against it.',
    'Wrote automation scripts for testing and deployment.',
  ],
} as const;

export const STACK_GROUPS = [
  {
    title: 'Backend',
    items: ['FastAPI', 'Django', 'Spring Boot', 'REST APIs', 'JWT'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'SQLAlchemy', 'Schema design', 'Indexing'],
  },
  {
    title: 'Languages & tools',
    items: ['Python', 'Java', 'Docker', 'Git', 'GitHub', 'Postman'],
  },
] as const;

export const CONTACT = {
  heading: 'Open to backend roles',
  body: 'Python / FastAPI / PostgreSQL, or Java and Spring Boot. Email is the fastest way to reach me.',
  resumeNote:
    'Résumé is a PDF — ask and I will send the current version.',
} as const;
