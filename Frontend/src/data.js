
export const services = [
  ['web-development', 'Web Development', 'Business websites and web applications built around your goals.'],
  ['software-development', 'Software Development', 'Custom portals and workflow automation for daily operations.'],
  ['mobile-app-development', 'Mobile App Development', 'Native and cross-platform apps, from planning to upkeep.'],
  ['android-app-development', 'Android App Development', 'Apps that work well across many Android devices.'],
  ['ios-app-development', 'iOS App Development', 'Polished apps for iPhone and iPad.'],
  ['cloud-computing', 'Cloud Computing', 'Hosting, migration and scaling for your applications.'],
  ['ai-machine-learning', 'AI & Machine Learning', 'Chatbots, automation and data-driven applications.'],
  ['ui-ux-design', 'UI/UX Design', 'Research, wireframes and prototypes people find easy to use.'],
  ['ecommerce-development', 'E-commerce Development', 'Online stores with catalogue, cart and checkout.'],
  ['crm-erp-development', 'CRM & ERP Development', 'Systems for sales, inventory and reporting.'],
].map(([slug, name, summary]) => ({ slug, name, summary }));

export const portfolioProjects = [
  {
    slug: 'operations-workspace',
    category: 'Web & software',
    title: 'Operations workspace',
    context: 'Operations teams',
    challenge: 'When tasks, updates and reports are spread across tools, teams can lose a clear view of daily work.',
    approach: 'A role-aware dashboard concept that brings workflow status and key reporting into one workspace.',
    capabilities: ['Workflow visibility', 'Role-based views', 'Reporting'],
    stack: ['React', 'Node.js', 'MongoDB'],
    relatedService: 'software-development',
    visual: 'operations',
  },
  {
    slug: 'customer-self-service-portal',
    category: 'Web & software',
    title: 'Customer self-service portal',
    context: 'Customer experience',
    challenge: 'Customers may need to contact a team just to check request status or find shared information.',
    approach: 'A portal concept for account access, request tracking and useful customer resources.',
    capabilities: ['Customer accounts', 'Request tracking', 'Shared resources'],
    stack: ['React', 'Express', 'MongoDB'],
    relatedService: 'web-development',
    visual: 'portal',
  },
  {
    slug: 'field-team-mobile',
    category: 'Mobile',
    title: 'Field team companion',
    context: 'Field operations',
    challenge: 'Teams working away from a desk need timely access to assignments and a simple way to share progress.',
    approach: 'A mobile workflow concept for assigned tasks, status updates and field notes.',
    capabilities: ['Task assignments', 'Progress updates', 'Mobile-first workflows'],
    stack: ['React', 'Node.js', 'MongoDB'],
    relatedService: 'mobile-app-development',
    visual: 'mobile',
  },
  {
    slug: 'digital-commerce-storefront',
    category: 'Digital commerce',
    title: 'Digital commerce storefront',
    context: 'Retail & commerce',
    challenge: 'A growing catalogue needs consistent product information and a clear path from discovery to checkout.',
    approach: 'An online storefront concept connecting product browsing, shopping flow and order visibility.',
    capabilities: ['Product catalogue', 'Shopping flow', 'Order visibility'],
    stack: ['React', 'Node.js', 'MongoDB'],
    relatedService: 'ecommerce-development',
    visual: 'commerce',
  },
];

export const blogPosts = [
  {
    slug: 'planning-a-mern-application',
    category: 'Architecture',
    title: 'Planning a MERN Application: Start with Workflows, Not Features',
    excerpt: 'A practical way to turn business requirements into a maintainable React, Express, and MongoDB application.',
    description: 'Plan a MERN application around user workflows, clear API boundaries, data ownership, and testing before implementation begins.',
    relatedService: 'software-development',
    sections: [
      {
        slug: 'map-the-work',
        heading: 'Map the work before choosing features',
        paragraphs: [
          'Start by describing who uses the product and what they need to accomplish. A workflow such as “staff review an inquiry and assign a follow-up” is more useful than a loose list of screens because it reveals the people, permissions, data, and decisions involved.',
          'Turn each workflow into a small set of user-visible outcomes. Keep the first release focused on the outcomes that remove the biggest operational friction; defer nice-to-have features until the core path is clear.',
        ],
      },
      {
        slug: 'set-clear-boundaries',
        heading: 'Give each layer a clear responsibility',
        paragraphs: [
          'React should present the experience and manage interface state. Express should own request validation, authorization, and application rules. MongoDB should persist domain data with constraints and indexes that match real query patterns.',
          'Define API resources and response shapes early. A predictable contract helps the frontend and backend develop in parallel and gives tests a stable target. Keep business rules out of presentation components so they can be checked consistently.',
        ],
      },
      {
        slug: 'model-the-lifecycle',
        heading: 'Model data around its lifecycle',
        paragraphs: [
          'For each record, decide who can create it, which fields can change, and when it should be archived or removed. Validate input on the server even when the interface already checks it; clients can be bypassed.',
          'Add indexes based on the filters and sorts the application actually uses. Avoid duplicating data without a clear consistency strategy, and make ownership and role checks part of the API design rather than a later patch.',
        ],
      },
      {
        slug: 'plan-quality-early',
        heading: 'Make quality part of the first release',
        paragraphs: [
          'Cover important business rules with focused tests, document the API contract, and decide how errors will be logged without exposing private data. Include deployment configuration, database backups, and a way to verify a release in the plan.',
          'A short architecture note and a small end-to-end test for the most important workflow can prevent expensive misunderstandings as the application grows.',
        ],
        bullets: [
          'Write down user roles and the actions each role is allowed to perform.',
          'Test invalid input and unauthorized requests, not only the happy path.',
          'Keep deployment, backups, and monitoring visible in the project scope.',
        ],
      },
    ],
  },
  {
    slug: 'secure-jwt-authentication-react-express',
    category: 'Security',
    title: 'JWT Authentication for React and Express: A Safer Starting Point',
    excerpt: 'Understand password storage, token handling, and server-side authorization before adding login to a MERN product.',
    description: 'A practical overview of secure JWT authentication for React and Express, including password hashing, token storage tradeoffs, and authorization checks.',
    relatedService: 'web-development',
    sections: [
      {
        slug: 'begin-with-the-threat-model',
        heading: 'Begin with the access model',
        paragraphs: [
          'List the roles in the product and the actions each role needs. Authentication answers who is signed in; authorization decides what that person can do. Treat them as separate checks and enforce both on the server.',
          'For a small application, compare signed tokens with server-side sessions before choosing. JWTs can help in distributed systems, but they add lifecycle and revocation decisions that a traditional session may handle more simply.',
        ],
      },
      {
        slug: 'protect-passwords',
        heading: 'Protect credentials and account recovery',
        paragraphs: [
          'Never store plaintext passwords or reversible password encryption. Use a password-hashing function designed for credentials, such as Argon2id or bcrypt, with an appropriate work factor and unique salt.',
          'Account recovery deserves the same care: use short-lived, single-use reset tokens, avoid revealing whether an email address is registered, and invalidate relevant sessions after a successful reset.',
        ],
      },
      {
        slug: 'handle-tokens-deliberately',
        heading: 'Choose token storage with its tradeoffs in mind',
        paragraphs: [
          'JavaScript-accessible storage, including local storage, can expose bearer tokens if a cross-site scripting flaw occurs. HttpOnly, Secure, SameSite cookies reduce direct script access, but cookie-based authentication needs a deliberate CSRF strategy and correct cookie settings.',
          'Keep access-token lifetimes short enough for the product’s risk, validate signature, issuer, audience, and expiry on the API, and define how refresh and revocation work. Do not accept an unexpected signing algorithm or trust token claims without verification.',
        ],
      },
      {
        slug: 'authorize-every-request',
        heading: 'Authorize each protected action on the API',
        paragraphs: [
          'Hiding a button in React improves the interface; it does not secure the operation. For every protected endpoint, check the authenticated identity, role, and ownership of the specific resource before reading or changing data.',
          'Add rate limits to sensitive endpoints, keep secrets out of source control, use HTTPS in production, and log security events without recording passwords, tokens, or unnecessary personal information.',
        ],
        bullets: [
          'Use password hashing, not encryption or plaintext storage.',
          'Choose cookies or browser storage based on the threat model and protections required.',
          'Test authorization failures directly against the API.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-reliable-inquiry-form',
    category: 'Product delivery',
    title: 'From Contact Form to Reliable Inquiry Workflow',
    excerpt: 'Design a lead form as a small business workflow: validate, protect, persist, route, and track each inquiry.',
    description: 'Learn how to build a reliable contact and lead inquiry flow with server-side validation, spam controls, durable storage, and clear follow-up status.',
    relatedService: 'software-development',
    sections: [
      {
        slug: 'ask-for-what-you-need',
        heading: 'Ask only for information you will use',
        paragraphs: [
          'Every additional field can make a form harder to complete. Start with the minimum details needed to respond, explain why sensitive or optional information is requested, and make the next step clear after submission.',
          'Use accessible labels, useful error messages, and field-level validation. Keep server-side validation authoritative because browser checks can be skipped or manipulated.',
        ],
      },
      {
        slug: 'protect-the-endpoint',
        heading: 'Protect the submission endpoint',
        paragraphs: [
          'Apply sensible request-size limits and rate limits, validate formats and lengths, and use spam controls that do not block legitimate users unnecessarily. Do not trust hidden fields or client-provided routing values.',
          'Avoid returning stack traces or internal details to the browser. Log enough context to investigate failures while limiting access to personal information.',
        ],
      },
      {
        slug: 'persist-before-notifying',
        heading: 'Persist first, then notify',
        paragraphs: [
          'Save a valid inquiry with an explicit status before sending an acknowledgement or notification. This keeps the submission available for follow-up if an email provider is temporarily unavailable.',
          'For higher volumes, move notifications to a retryable background job. Make retries safe so a temporary failure does not create duplicate inquiries or send repeated messages without control.',
        ],
      },
      {
        slug: 'make-follow-up-visible',
        heading: 'Make ownership and follow-up visible',
        paragraphs: [
          'A useful inquiry record can include its source, creation time, status, assigned owner, and next action. Give staff only the access they need and define a retention policy for enquiries that are no longer required.',
          'The goal is not a complicated CRM on day one. It is a dependable path from a visitor’s question to a human response, with enough visibility to see where each request stands.',
        ],
        bullets: [
          'Validate and normalize data on the server.',
          'Keep form submission durable even when notifications fail.',
          'Track inquiry status and limit access to personal information.',
        ],
      },
    ],
  },
];

export const futureCareerRoles = [
  {
    title: 'Frontend Engineer',
    department: 'Engineering',
    workMode: 'Remote / hybrid possibilities',
    experience: 'Early to mid-career',
    responsibilities: [
      'Build accessible, responsive React interfaces.',
      'Work with API contracts, loading states, and practical frontend tests.',
      'Contribute to code reviews and maintainable component patterns.',
    ],
    status: 'Upcoming / future cohort',
  },
  {
    title: 'Backend Engineer',
    department: 'Engineering',
    workMode: 'Remote / hybrid possibilities',
    experience: 'Early to mid-career',
    responsibilities: [
      'Design clear REST API boundaries with Node.js and Express.',
      'Implement data validation, access controls, and reliable persistence.',
      'Add focused tests and useful API documentation.',
    ],
    status: 'Upcoming / future cohort',
  },
  {
    title: 'Product Designer',
    department: 'Product & design',
    workMode: 'Remote / hybrid possibilities',
    experience: 'Portfolio-led; level flexible',
    responsibilities: [
      'Turn user and business needs into clear journeys and prototypes.',
      'Collaborate with engineers to make interfaces accessible and buildable.',
      'Use feedback to refine product flows and design patterns.',
    ],
    status: 'Upcoming / future cohort',
  },
];

export const pending = [
  ['industries', 'Industries We Serve'],
  ['case-studies', 'Case Studies'], ['projects', 'Our Projects'], ['team', 'Our Team'],
  ['testimonials', 'Testimonials'], ['faq', 'FAQ'],
];
