/* Single source of truth for SnapNode site content. */

export const site = {
  name: 'SnapNode',
  tagline: 'Engineering Intelligent Software',
  email: 'snapnode@gmail.com',
  phone: '+1 (312) 774-3556',
  location: 'Chicago, IL',
  linkedin: 'https://www.linkedin.com/company/snapnode',
  github: 'https://github.com/snapnode',
}

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Founders', href: '#founders' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const heroStats = [
  { value: 40, suffix: '+', label: 'Systems shipped' },
  { value: 99.98, suffix: '%', label: 'Uptime maintained', decimals: 2 },
  { value: 5, suffix: '', label: 'Senior engineers' },
  { value: 12, suffix: 'k', label: 'Deploys automated' },
]

export type Service = {
  title: string
  blurb: string
  points: string[]
  icon: string
}

export const services: Service[] = [
  {
    title: 'Custom Software Development',
    blurb: 'Production systems built to your domain, not a template.',
    points: ['Domain-driven design', 'Type-safe end to end', 'Test-covered releases'],
    icon: 'code',
  },
  {
    title: 'AI & LLM Applications',
    blurb: 'Agents, RAG, and copilots wired into real workflows.',
    points: ['Retrieval pipelines', 'Evals & guardrails', 'Claude / OpenAI'],
    icon: 'spark',
  },
  {
    title: 'Cloud Engineering',
    blurb: 'Infrastructure that scales quietly and costs less.',
    points: ['AWS · Azure', 'Kubernetes', 'IaC with Terraform'],
    icon: 'cloud',
  },
  {
    title: 'Automation',
    blurb: 'Remove the manual step. Then remove the next one.',
    points: ['Workflow engines', 'Event pipelines', 'Zero-touch ops'],
    icon: 'bolt',
  },
  {
    title: 'Web Platforms',
    blurb: 'Fast, accessible products people actually enjoy using.',
    points: ['React · Next.js', 'Design systems', 'Core Web Vitals'],
    icon: 'layers',
  },
  {
    title: 'Business Intelligence',
    blurb: 'Turn raw events into decisions leadership can trust.',
    points: ['Warehousing', 'Live dashboards', 'Predictive models'],
    icon: 'chart',
  },
  {
    title: 'Cyber Security',
    blurb: 'Secure by design — reviewed, hardened, monitored.',
    points: ['Threat modeling', 'Pen testing', 'Compliance-ready'],
    icon: 'shield',
  },
  {
    title: 'API Integrations',
    blurb: 'Connect the tools you already run into one system.',
    points: ['REST · GraphQL', 'Webhooks & events', 'Resilient sync'],
    icon: 'plug',
  },
  {
    title: 'Product Development',
    blurb: 'From whiteboard to launched product, one team.',
    points: ['Discovery & specs', 'Rapid prototyping', 'Iterative delivery'],
    icon: 'compass',
  },
]

export type CaseStudy = {
  id: string
  client: string
  title: string
  sector: string
  year: string
  summary: string
  overview: string
  challenge: string
  solution: string
  impact: { value: string; label: string }[]
  stack: string[]
  accent: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'jnj',
    client: 'JNJ Construction Group',
    title: 'Construction Workflow Automation',
    sector: 'Construction',
    year: '2024',
    summary:
      'A custom platform that replaced spreadsheets and phone calls with one automated field-to-office workflow.',
    overview:
      'JNJ ran projects across scattered spreadsheets, texts, and paper approvals. We built a single system connecting the field to the back office in real time.',
    challenge:
      'Bids, change orders, and daily logs lived in disconnected tools. Approvals stalled for days and margins leaked on every project.',
    solution:
      'A tailored workflow engine with role-based approvals, automated document generation, and live project dashboards — mobile-first for crews on site.',
    impact: [
      { value: '68%', label: 'Faster approvals' },
      { value: '5 hrs', label: 'Saved per PM weekly' },
      { value: '100%', label: 'Projects on one system' },
    ],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
    accent: '#7c6bff',
  },
  {
    id: 'homepilot',
    client: 'HomePilot',
    title: 'Intelligent Property Operations',
    sector: 'PropTech',
    year: '2024',
    summary:
      'Lease automation, property finance, and tenant communication unified into one intelligent platform.',
    overview:
      'HomePilot brings lease automation, property finance, and communication together in one intelligent platform — everything a manager needs to run properties with confidence.',
    challenge:
      'Property managers juggled leasing software, spreadsheets for finance, and email for tenants. Nothing talked to each other and mistakes were expensive.',
    solution:
      'An integrated platform with automated lease lifecycles, real-time financial reporting, and an AI assistant that drafts tenant communications and flags risk.',
    impact: [
      { value: '3x', label: 'Faster lease turnaround' },
      { value: '90%', label: 'Less manual data entry' },
      { value: '1', label: 'Platform, not five tools' },
    ],
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'Claude', 'Azure'],
    accent: '#5eb0ff',
  },
]

export type Capability = {
  title: string
  blurb: string
  delivered: string
  tags: string[]
}

export const capabilities: Capability[] = [
  {
    title: 'AI / ML',
    blurb: 'Applied models and LLM systems that ship to production.',
    delivered: 'Built a document-understanding pipeline processing 20k contracts a month with human-level extraction accuracy.',
    tags: ['RAG', 'Fine-tuning', 'Evals', 'Agents'],
  },
  {
    title: 'Web Development',
    blurb: 'High-performance web platforms and design systems.',
    delivered: 'Rebuilt a SaaS dashboard cutting load time 4x and lifting activation with a fully accessible design system.',
    tags: ['Next.js', 'Design Systems', 'a11y', 'Edge'],
  },
  {
    title: 'Cyber Security',
    blurb: 'Security engineering, audits, and hardening.',
    delivered: 'Ran a full threat model and pen test ahead of a fintech launch, closing 30+ findings before go-live.',
    tags: ['Threat Modeling', 'Pen Testing', 'SOC 2', 'IAM'],
  },
  {
    title: 'Cloud & DevOps',
    blurb: 'Reliable infrastructure and automated delivery.',
    delivered: 'Migrated a monolith to containers on Kubernetes with zero-downtime deploys and 40% lower cloud spend.',
    tags: ['Kubernetes', 'Terraform', 'CI/CD', 'Observability'],
  },
]

export const whyPoints = [
  {
    title: 'Engineering mindset',
    body: 'We reason from first principles and write code we would want to maintain. No shortcuts that become tomorrow’s incident.',
  },
  {
    title: 'Modern technology stack',
    body: 'Type-safe, tested, and built on tools proven at scale — chosen for the problem, not for hype.',
  },
  {
    title: 'Fast iteration',
    body: 'Small, frequent releases. You see working software every week, not a big reveal at the end.',
  },
  {
    title: 'Scalable architecture',
    body: 'Systems designed for the traffic you’ll have next year, not just the demo today.',
  },
  {
    title: 'AI-first workflows',
    body: 'We build with AI in the loop — and embed it in your product where it creates real leverage.',
  },
  {
    title: 'Long-term partnerships',
    body: 'Most of our work is with clients who came back. We optimize for the relationship, not the invoice.',
  },
  {
    title: 'Business-focused engineering',
    body: 'Every technical decision maps to an outcome you care about: revenue, cost, speed, or risk.',
  },
]

export const processSteps = [
  {
    n: '01',
    title: 'Discover',
    body: 'We map the problem, constraints, and the outcome that matters. Clear scope before a line of code.',
  },
  {
    n: '02',
    title: 'Design',
    body: 'Architecture, data model, and interface designed together — so the system and the experience fit.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'Type-safe, tested code shipped in weekly increments you can review and steer.',
  },
  {
    n: '04',
    title: 'Deploy',
    body: 'Automated pipelines, observability, and zero-downtime releases from day one.',
  },
  {
    n: '05',
    title: 'Scale',
    body: 'We harden, optimize, and grow the system alongside your business.',
  },
]

export const techGroups = [
  { label: 'Frontend', items: ['React', 'Next.js'] },
  { label: 'Backend', items: ['Node.js', 'Java', 'Spring Boot', 'Python'] },
  { label: 'Infra', items: ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Terraform', 'CI/CD'] },
  { label: 'Data', items: ['PostgreSQL', 'MongoDB'] },
  { label: 'AI', items: ['OpenAI', 'Claude'] },
  { label: 'Tooling', items: ['GitHub'] },
]

export type Founder = {
  name: string
  role: string
  initials: string
  bio: string
  expertise: string[]
  tech: string[]
  enjoys: string
  github: string
  linkedin: string
  hue: number
}

export const founders: Founder[] = [
  {
    name: 'Muhammad Saad Hassan',
    role: 'Software Engineer · Cloud',
    initials: 'MS',
    bio: 'Builds resilient backends and cloud infrastructure. Turns messy requirements into systems that stay up.',
    expertise: ['Cloud Architecture', 'AI Integrations', 'Distributed Systems'],
    tech: ['AWS', 'Kubernetes', 'Node.js', 'Python'],
    enjoys: 'Designing systems that scale without drama.',
    github: 'https://github.com/snapnode',
    linkedin: 'https://www.linkedin.com/company/snapnode',
    hue: 258,
  },
  {
    name: 'Mubariz A. Khan',
    role: 'AI Engineer · LLM Applications',
    initials: 'MK',
    bio: 'Designs LLM applications and automation that hold up in production, with evals to prove it.',
    expertise: ['LLM Applications', 'Automation', 'Agents'],
    tech: ['Claude', 'OpenAI', 'Python', 'LangGraph'],
    enjoys: 'Teaching software to do the boring work.',
    github: 'https://github.com/snapnode',
    linkedin: 'https://www.linkedin.com/company/snapnode',
    hue: 222,
  },
  {
    name: 'Mubeen Ghauri',
    role: 'Full Stack · DevOps Engineer',
    initials: 'MG',
    bio: 'Ships end to end — from interface to pipeline. Obsessed with fast, reliable delivery.',
    expertise: ['Full Stack', 'DevOps', 'CI/CD'],
    tech: ['React', 'Docker', 'Terraform', 'Node.js'],
    enjoys: 'Deleting manual steps from the release process.',
    github: 'https://github.com/snapnode',
    linkedin: 'https://www.linkedin.com/company/snapnode',
    hue: 168,
  },
  {
    name: 'Uzair Faheem',
    role: 'Product Development · Software Engineer',
    initials: 'UF',
    bio: 'Bridges product and engineering, keeping every build anchored to real user value.',
    expertise: ['Product Development', 'Software Engineering', 'UX'],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
    enjoys: 'Turning a rough idea into a shipped product.',
    github: 'https://github.com/snapnode',
    linkedin: 'https://www.linkedin.com/company/snapnode',
    hue: 288,
  },
  {
    name: 'Rayyan Ahmad',
    role: 'Business Intelligence · Cyber Security',
    initials: 'RA',
    bio: 'Turns data into decisions and keeps the whole system secure while doing it.',
    expertise: ['Business Intelligence', 'Cyber Security', 'Data Engineering'],
    tech: ['Python', 'PostgreSQL', 'SIEM', 'dbt'],
    enjoys: 'Finding the signal — and the vulnerability.',
    github: 'https://github.com/snapnode',
    linkedin: 'https://www.linkedin.com/company/snapnode',
    hue: 32,
  },
]

export const testimonials = [
  {
    quote:
      'They replaced our spreadsheet chaos with one system the whole crew actually uses. Approvals that took days now take hours.',
    name: 'Operations Director',
    company: 'JNJ Construction Group',
    project: 'Workflow Automation',
  },
  {
    quote:
      'SnapNode understood property operations better than vendors we’d used for years. The AI assistant alone saved us a hire.',
    name: 'Managing Partner',
    company: 'HomePilot',
    project: 'Property Platform',
  },
  {
    quote:
      'Senior engineers who ship. We saw working software every week and never had to translate business into tech twice.',
    name: 'Founder',
    company: 'Seed-stage SaaS',
    project: 'AI Platform',
  },
]
