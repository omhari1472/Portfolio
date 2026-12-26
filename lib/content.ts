// Everything the site says, in one place. Written to be skimmed: who I am,
// four pieces of work told as problem, approach, hard part and result, then
// the short facts. Figures come from my resume and the merged work itself.

export const me = {
  name: 'Hari Om',
  role: 'Backend Engineer',
  location: 'Bengaluru, India',
  timezone: 'IST, UTC+5:30',
  email: 'omhari1472@gmail.com',
  github: 'https://github.com/omhari1472',
  linkedin: 'https://www.linkedin.com/in/om-hari/',
  site: 'https://hari-om-portfolio.vercel.app',
  status: 'Open to senior backend roles',
  availability: 'Open to senior backend and infrastructure roles, remote or with relocation to the UK or US.',
  intro:
    'I’m Hari. I build the part of a product that customers never see and always notice when it breaks: the APIs, the queues, the servers, and the security around them.',
} as const;

// What I am doing this month, shown beside the headline.
export const now = {
  title: 'Backend Engineer at Outengine',
  meta: 'Remote, for a UK startup · since Feb 2026',
  points: [
    'Leading the backend of a self-serve outreach product, public since October 2026.',
    'Running production: deploys, a private network, logging and alerts.',
    'Working from Bengaluru with daily overlap on UK hours.',
  ],
} as const;

// Outcomes, not activity.
export const outcomes = [
  { value: '5× faster', label: 'new client setup', note: '15 minutes down to 2 or 3' },
  { value: '1,000+', label: 'tenants in load tests', note: 'isolated by the database itself' },
  { value: '4.5×', label: 'cheaper AI replies', note: 'through prompt caching' },
  { value: '3,000+', label: 'people using my extensions', note: 'rated 4.6 on the Chrome store' },
] as const;

export const story = [
  { year: '2024', title: 'An intern with a CRM to build', body: 'I started by writing the backend for a sales CRM: bookings, calendars, calls. It taught me the thing I still care about most, which is that software is only finished when someone else can rely on it.' },
  { year: '2025', title: 'Real users, same-day feedback', body: 'A year later I was shipping Chrome extensions to a few thousand people and wiring five payment gateways into one checkout. Real users are honest. If something is slow or wrong, you hear about it the same day.' },
  { year: '2026', title: 'The one who gets the alert', body: 'Today I own the backend and infrastructure of an AI outreach platform. I led it from the first commit to a public launch, and I am the person who gets paged when it misbehaves. I like that. Being on the hook for a system is what makes you build it properly.' },
] as const;

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  result: { value: string; label: string };
  problem: string;
  approach: string;
  hard: string;
  outcome: string[];
  stack: string[];
  /** One line under the animation for each of the three steps. */
  captions: [string, string, string];
}

export const cases: CaseStudy[] = [
  {
    id: 'multitenant',
    tag: 'Platform',
    title: 'One engine for a thousand customers, instead of one each',
    result: { value: '5× faster', label: 'client setup, from 15 minutes to 2 or 3' },
    problem:
      'Every new client got their own copy of the email-sending engine. Setting one up took about fifteen minutes of provisioning, and each copy was one more thing to deploy, watch and pay for.',
    approach:
      'I turned the engine into a shared service. Every table got a tenant column and a PostgreSQL row-level security policy, so the database itself refuses to show one client another client’s rows. The control plane learned to place clients on a shared pool, and the gateway learned to carry the tenant through every request.',
    hard:
      'Isolation you cannot prove is not isolation. I rewrote the test suite to run every case as a specific tenant, and that is what caught an API key that could be read across tenants before any customer was on it.',
    outcome: ['Load-tested with more than 1,000 tenants', 'New clients live in 2 to 3 minutes', 'One deployment to run instead of one per client'],
    stack: ['PostgreSQL row-level security', 'TypeScript', 'Go gateway', 'Docker'],
    captions: ['Six clients meant six separate engines.', 'One engine. The database keeps every client apart.', 'A test tried to read across clients. Blocked.'],
  },
  {
    id: 'launch',
    tag: 'Product',
    title: 'From an empty repository to a public launch',
    result: { value: 'Oct 2026', label: 'public launch, with a team of three' },
    problem:
      'The company wanted a self-serve product where a customer signs up, describes who they sell to, and pays only for results. Nothing existed yet, and it had to run without an engineer holding each customer’s hand.',
    approach:
      'I built the first API alone in six weeks, then led the backend with two other engineers through launch: the campaign pipeline, usage-based billing on Stripe, an AI agent that sets up a campaign in one click, and an AI reply agent that answers prospects.',
    hard:
      'The failure nobody plans for is the quiet one: a campaign that starts and then sends nothing. I added a plain answer to “why is this stuck”, limits per customer, and an alert that fires when a launch goes silent, so we hear about it before the customer does.',
    outcome: ['Campaign setup went from hours to one click', 'AI replies 4.5 times cheaper per message', 'Billing tied to results, not seats'],
    stack: ['TypeScript', 'Bun', 'PostgreSQL', 'Stripe', 'LLM agents'],
    captions: ['Day one: an empty repository.', 'Piece by piece, to a public launch.', 'A campaign goes quiet. We hear about it first.'],
  },
  {
    id: 'deliverability',
    tag: 'Infrastructure',
    title: 'Finding out why good emails were landing in spam',
    result: { value: '78 of 173', label: 'sending domains found burnt' },
    problem:
      'Campaigns were underperforming and nobody could say why. It might have been the copy, the domains, or the mailboxes. Guessing was expensive, because every wrong guess burned more sending reputation.',
    approach:
      'I built a private warm-up network so new mailboxes earn trust before they send, and placement tests that send to seed inboxes at Google and Microsoft and record where each message lands. A daily probe now runs against every live campaign.',
    hard:
      'Email infrastructure punishes small mistakes. A redeploy must never send the same message twice, mail connections leak if you let them, and login tokens go stale without warning. Most of the work was making the system survive its own restarts.',
    outcome: ['A 173-domain audit traced the problem to 78 domains', 'Placement checked daily on live campaigns', 'Warm-up runs unattended'],
    stack: ['NestJS', 'BullMQ', 'Redis', 'IMAP and SMTP', 'OAuth 2.0'],
    captions: ['Good emails, landing in spam.', '173 sending domains, each one tested.', '78 of them were burnt.'],
  },
  {
    id: 'security',
    tag: 'Security',
    title: 'Hardening a product the week it opened to the public',
    result: { value: '4 days', label: 'for a full security sweep' },
    problem:
      'Open signup changes who your users are. A product that was safe with invited customers now had to be safe against anyone on the internet with a browser and some free time.',
    approach:
      'I went through the product the way an attacker would: what the server will fetch if you ask it to, how a session can be stolen or reused, what a script injected into a page could reach, and how signup can be abused. Then I fixed what I found, and moved the servers behind a private network so they cannot be reached from the internet at all.',
    hard:
      'Changing how login works on a live product. I moved sessions to cookies that scripts cannot read, with protection against forged requests and the ability to revoke a session, in phases, so nobody was logged out mid-task.',
    outcome: ['25 fixes merged in four days', 'No server reachable from the public internet', 'Bot protection and limits on signup'],
    stack: ['Session security', 'Cloudflare WAF', 'Tailscale', 'Turnstile'],
    captions: ['Open signup: anyone can knock.', 'The servers move behind a private network.', 'Sessions that cannot be stolen, and can be revoked.'],
  },
];

export const more = [
  { title: 'LinkedIn extension with AI replies', where: 'NxtJob.ai', line: 'Rebuilt a Chrome extension and added replies written by an LLM with context from the conversation. 3,000+ installs, 500+ people using it daily.' },
  { title: 'Five payment gateways, one checkout', where: 'NxtJob.ai', line: 'Razorpay, PhonePe, Paytm, Cashfree and Stripe behind a single payment layer, with invoices and access handled automatically.' },
  { title: 'A booking engine for a sales team', where: 'NxtJob.ai', line: 'Assigns each call to whichever rep is free. Working out open slots became 70% faster.' },
  { title: 'Resumes in days, not a month', where: 'NxtJob.ai', line: 'An AI pipeline that tailors a resume to a job. It took the process from about 30 days to under a week.' },
  { title: 'Google Calendar client', where: 'Open source', line: 'A small TypeScript library that handles sign-in, token refresh and events. More than 1,000 downloads on npm.' },
  { title: 'Narad and Postly', where: 'My own products', line: 'Two Chrome extensions I am building for myself: a WhatsApp outreach CRM and a LinkedIn writing assistant.' },
] as const;

export const principles = [
  { title: 'I stay after it ships', body: 'Launch is the middle of the job. I set up the logs and alerts, I read them, and I fix what they show. If I built it, I want to be the one who gets paged.' },
  { title: 'Boring on purpose', body: 'I reach for PostgreSQL, queues and plain HTTP before anything clever. The interesting part should be the product, not the plumbing.' },
  { title: 'Safe by default', body: 'I would rather the database refuse a bad query than trust every line of code to remember the rule. Guardrails belong in the system, not in people’s heads.' },
  { title: 'Small steps, every day', body: 'I ship in small pieces that are easy to review and easy to undo. In ten months that added up to 496 merged pull requests across ten repositories.' },
] as const;

export const experience = [
  {
    company: 'Outengine',
    role: 'Backend Engineer',
    period: 'Feb 2026 to now',
    place: 'London, remote',
    tags: ['TypeScript', 'Bun', 'NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Go', 'SvelteKit'],
    points: [
      'Led backend development of a self-serve, pay-per-result outreach product from first build to public launch in October 2026, coordinating two engineers and reporting to the founder.',
      'Built a distributed email dispatch and warm-up engine on a five-queue Redis and BullMQ pipeline, with IMAP connection pooling, token lifecycle management, bounce detection and per-mailbox deliverability scoring. A 173-domain audit traced spam placement to 78 burnt domains.',
      'Converted the sending engine into a multi-tenant service with PostgreSQL row-level security on every table, load-tested at 1,000+ tenants, cutting client provisioning from 15 minutes to 2 or 3.',
      'Built an AI orchestration agent that routes one customer prompt across four services (data sourcing, contact enrichment, inbox warm-up, sequence execution), replacing about two hours of manual campaign setup.',
      'Own production infrastructure and security: Docker on Hetzner, GitHub Actions CI/CD, a Cloudflare WAF, and servers on a private Tailscale network. Led a hardening sweep that moved auth to httpOnly sessions with CSRF protection and revocation.',
      'Shipped usage-based Stripe billing and an LLM reply agent that is 4.5 times cheaper per reply through prompt caching, plus Grafana Loki logging and Slack alerting across services.',
    ],
  },
  {
    company: 'NxtJob.ai',
    role: 'Software Development Engineer',
    period: 'Jun 2025 to Oct 2025',
    place: 'Bengaluru',
    tags: ['React', 'Next.js', 'Node.js', 'TypeScript', 'LLMs', 'RAG'],
    points: [
      'Developed an AI chat-reply system using LLMs and RAG for the LinkedIn Chrome extension, improving response reliability by 40% for 500+ daily active users.',
      'Revamped the LinkedIn and WhatsApp Chrome extensions with chat categorisation and scheduling, increasing engagement by 30% across 2,000+ users.',
      'Engineered a multi-gateway payments platform (PhonePe, Paytm, Razorpay, Cashfree, Stripe) with automated invoicing and access control, improving operational efficiency by 25%.',
    ],
  },
  {
    company: 'NxtJob.ai',
    role: 'Software Development Engineer Intern',
    period: 'Sep 2024 to May 2025',
    place: 'Bengaluru',
    tags: ['Node.js', 'MySQL', 'Drizzle ORM', 'AWS SES', 'Cloudflare Workers'],
    points: [
      'Built Omega, an LLM and RAG pipeline for job-specific resume generation that cut creation time from 30 days to 3 to 5 days for 500+ users; owned it from concept to production.',
      'Built a role-based ERP and CRM backend handling 10,000+ records a month, with Google Calendar sync under 200 ms and an AWS SES automation engine that halved redundant email.',
      'Built a booking engine that assigns sales reps by availability, cutting slot-computation latency by 70%.',
    ],
  },
] as const;

export const stack = [
  { group: 'Every day', items: ['TypeScript', 'Node.js and Bun', 'PostgreSQL', 'Redis', 'Docker'] },
  { group: 'Often', items: ['NestJS', 'BullMQ', 'Drizzle', 'GitHub Actions', 'Cloudflare', 'Stripe', 'LLM APIs'] },
  { group: 'When needed', items: ['Go', 'Python', 'React and Next.js', 'SvelteKit', 'Tailscale', 'Grafana Loki'] },
] as const;

export const beyond = [
  { year: '2025', title: 'B.E. in Information Science', detail: 'NIE Institute of Technology, Mysuru. CGPA 8.4.' },
  { year: '2024', title: 'Qualified GATE', detail: 'India’s national graduate engineering exam.' },
  { year: '2023', title: 'Top 8 of 100+ teams', detail: 'RVITM Hackathon. I led the backend of a luggage storage finder for travellers.' },
  { year: '2022', title: 'Third prize', detail: 'VVCE Hackathon, for a queue management system.' },
] as const;
