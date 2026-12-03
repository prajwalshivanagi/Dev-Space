// Rule-based recommendation engine. Keep it separate from the UI:
// later, replace generatePlan() with a call to an AI API route and nothing else changes.
import type { Item, Plan, Section } from './types'

interface Template {
  name: string; keys: string[]; users: string[]; features: string[]
  frontend: Item[]; backend: Item[]; database: Item[]; auth: Item[]; apis: Item[]
}
const t = (label: string, note: string): Item => ({ label, note })

const TEMPLATES: Template[] = [
  { name: 'Blog or content website', keys: ['cms', 'article', 'news', 'magazine', 'publish', 'blog'],
    users: ['Readers who browse articles', 'Editors who write and publish'],
    features: ['read and search articles', 'filter posts by category or tag', 'write and edit posts (editor)', 'subscribe to updates'],
    frontend: [t('Next.js', 'Static and server rendering make articles fast and search-friendly.'), t('Tailwind CSS', 'Readable typography and layouts.')],
    backend: [t('Next.js route handlers', 'Enough for publishing and subscription endpoints.')],
    database: [t('PostgreSQL or Markdown files', 'Use files for a small blog and a database once editors need an admin screen.')],
    auth: [t('Auth.js for editors only', 'Readers do not need accounts.')],
    apis: [t('Email service', 'Sends newsletters and subscription confirmations.')] },
  { name: 'Real-time chat app', keys: ['chat app', 'messaging', 'real-time', 'realtime', 'messenger', 'chat room'],
    users: ['People chatting one to one or in groups', 'Moderators who manage rooms'],
    features: ['send and receive messages instantly', 'create and join chat rooms', 'see who is online', 'view message history'],
    frontend: [t('React with TypeScript', 'Typed message objects reduce bugs in live updates.'), t('Tailwind CSS', 'Responsive chat layout.')],
    backend: [t('Node.js with Socket.IO', 'Keeps a live connection open so messages arrive instantly.')],
    database: [t('PostgreSQL or MongoDB', 'Stores users, rooms and message history.')],
    auth: [t('Auth.js', 'Each message must belong to a signed-in user.')],
    apis: [t('Push notification service', 'Alerts users when the app is closed.')] },
  { name: 'Booking and reservation system', keys: ['booking', 'reservation', 'appointment', 'schedule', 'hotel', 'clinic', 'salon'],
    users: ['Customers who book a slot', 'Staff who manage availability'],
    features: ['see available dates and times', 'book, change or cancel a reservation', 'receive a confirmation', 'manage availability (admin)'],
    frontend: [t('Next.js with TypeScript', 'Forms and date pickers with typed data.'), t('Tailwind CSS', 'Clear calendar and form layouts.')],
    backend: [t('Next.js route handlers', 'Checks availability on the server to prevent double bookings.')],
    database: [t('PostgreSQL', 'Transactions protect against two people booking the same slot.')],
    auth: [t('Auth.js', 'Customers and staff need different access.')],
    apis: [t('Email or SMS service', 'Confirmations and reminders.'), t('Calendar API', 'Optional calendar sync.')] },
  { name: 'Analytics dashboard', keys: ['dashboard', 'analytics', 'report', 'chart', 'visualization', 'admin panel'],
    users: ['Managers reviewing numbers', 'Analysts exploring trends'],
    features: ['see key numbers at a glance', 'filter data by date and category', 'view charts and tables', 'export a report'],
    frontend: [t('React with TypeScript', 'Typed data keeps charts and tables consistent.'), t('Recharts or Chart.js', 'Ready-made charts so you do not draw them by hand.')],
    backend: [t('Node.js with Express', 'Aggregates data and serves it as JSON.')],
    database: [t('PostgreSQL', 'Strong at grouping and summarising data with SQL.')],
    auth: [t('Auth.js', 'Business data should be visible only to signed-in users.')],
    apis: [t('Data source API or CSV import', 'Brings in the numbers you want to show.')] },
  { name: 'Social media platform', keys: ['social', 'community', 'forum', 'feed', 'network', 'followers'],
    users: ['Members who post and follow others', 'Moderators who keep the community safe'],
    features: ['create posts and comments', 'follow other members', 'see a personalised feed', 'report content'],
    frontend: [t('Next.js with TypeScript', 'Server rendering for public profiles and posts.'), t('Tailwind CSS', 'Consistent cards and feed layout.')],
    backend: [t('Node.js with Express', 'Handles posts, follows and moderation.')],
    database: [t('PostgreSQL', 'Follower and post relationships map well to tables.')],
    auth: [t('Auth.js', 'Profiles and permissions depend on identity.')],
    apis: [t('Image storage (Cloudinary)', 'Stores and resizes uploaded pictures.')] },
  { name: 'Online learning platform', keys: ['learning platform', 'lms', 'course', 'lesson', 'e-learning', 'classroom'],
    users: ['Students taking courses', 'Instructors who publish lessons'],
    features: ['browse and enrol in courses', 'watch lessons and read notes', 'take quizzes', 'track course progress'],
    frontend: [t('Next.js with TypeScript', 'Course pages load fast and are easy to find in search.'), t('Tailwind CSS', 'Clean lesson and dashboard layouts.')],
    backend: [t('Next.js route handlers', 'Handles enrolment and progress updates.')],
    database: [t('PostgreSQL', 'Courses, lessons and progress are linked records.')],
    auth: [t('Auth.js', 'Progress belongs to each student.')],
    apis: [t('Video hosting (YouTube or Mux)', 'Streams lessons without hosting video yourself.')] },
  { name: 'Weather or public API app', keys: ['weather', 'movie', 'recipe', 'crypto', 'currency', 'public api', 'news app'],
    users: ['Anyone who wants quick information', 'Users who save favourites'],
    features: ['search for a city, title or item', 'see clear results from a public API', 'save favourites', 'handle loading and errors gracefully'],
    frontend: [t('React with TypeScript', 'Typed API responses prevent undefined errors.'), t('Tailwind CSS', 'Responsive result cards.')],
    backend: [t('Next.js route handler as a proxy', 'Hides the API key from the browser.')],
    database: [t('None (localStorage for favourites)', 'The data comes from the API, so no database is needed at first.')],
    auth: [t('None', 'The app is public.')],
    apis: [t('A free public API (OpenWeather, TMDB or similar)', 'Provides the data; check its rate limits.')] },
  { name: 'Expense and budget app', keys: ['expense', 'budget', 'finance', 'money', 'invoice', 'bank', 'savings'],
    users: ['Individuals watching their spending', 'Small businesses tracking invoices'],
    features: ['add income and expenses', 'group them by category', 'set monthly budgets', 'see spending charts'],
    frontend: [t('React with TypeScript', 'Typed amounts and categories avoid calculation mistakes.'), t('Recharts', 'Simple spending charts.')],
    backend: [t('Node.js with Express', 'REST API for transactions and budgets.')],
    database: [t('PostgreSQL', 'Reliable for money data and monthly reports.')],
    auth: [t('Auth.js', 'Financial records must stay private.')],
    apis: [t('Currency exchange API', 'Optional, for multi-currency support.')] },
  { name: 'E-commerce website', keys: ['shop', 'store', 'ecommerce', 'e-commerce', 'cart', 'product', 'sell'],
    users: ['Shoppers who browse and buy', 'Store admins who manage products and orders'],
    features: ['browse and search the product catalog', 'add items to a cart and check out', 'view their order history', 'manage products (admin)'],
    frontend: [t('Next.js', 'Server-rendered product pages load fast and are easy for search engines to read.'), t('Tailwind CSS', 'Quick, consistent responsive layouts for catalog grids.')],
    backend: [t('Next.js route handlers', 'Keeps cart, order and payment logic in one project.')],
    database: [t('PostgreSQL', 'Products, users and orders are related, so relational tables fit well.')],
    auth: [t('Auth.js', 'Ready-made login and sessions for shoppers and admins.')],
    apis: [t('Stripe', 'Hosted payments, so card details never touch your server.'), t('Email service (Resend)', 'Order confirmation emails.')] },
  { name: 'Tracker or task manager', keys: ['track', 'task', 'todo', 'manage', 'planner', 'kanban', 'job application', 'habit'],
    users: ['Individuals organising their own work', 'Small teams sharing a board'],
    features: ['add, edit and delete items', 'move items between statuses', 'search and filter the list', 'see progress on a dashboard'],
    frontend: [t('React with TypeScript', 'Typed data models keep a state-heavy UI predictable.'), t('Tailwind CSS', 'Fast styling for boards, cards and forms.')],
    backend: [t('Node.js with Express', 'A small REST API for create, read, update and delete.')],
    database: [t('PostgreSQL (SQLite while prototyping)', 'Simple relational data; start with localStorage for the first version.')],
    auth: [t('Optional: Auth.js', 'Only needed once more than one person uses the app.')],
    apis: [t('None required at first', 'Add calendar or email reminders later if a feature needs them.')] },
  { name: 'AI-powered study assistant', keys: ['ai', 'study', 'assistant', 'tutor', 'quiz', 'chatbot'],
    users: ['Students who want explanations and practice', 'Teachers who share study material'],
    features: ['ask questions and get explanations', 'save and organise study notes', 'practise with quizzes', 'track study progress'],
    frontend: [t('Next.js with TypeScript', 'One framework for the interface and the server code.'), t('Tailwind CSS', 'Clean chat and notes layouts.')],
    backend: [t('Next.js route handlers', 'Calls the AI service from the server so the API key never reaches the browser.')],
    database: [t('PostgreSQL', 'Stores notes, quiz results and chat history.')],
    auth: [t('Auth.js', 'Each student needs private notes and history.')],
    apis: [t('A language model API', 'Called only from the server; add rate limiting to control cost.')] },
  { name: 'Personal portfolio', keys: ['portfolio', 'personal', 'resume', 'cv', 'showcase'],
    users: ['Recruiters and hiring managers', 'Clients and collaborators'],
    features: ['read about me and my skills', 'browse my projects', 'download my CV', 'contact me through a form'],
    frontend: [t('Next.js with static rendering', 'Fast, search-friendly pages with almost no hosting cost.'), t('Tailwind CSS', 'Easy to keep spacing and type consistent.')],
    backend: [t('None needed', 'A form service or one small route handles the contact form.')],
    database: [t('None (Markdown or JSON files)', 'Project content rarely changes, so files are simpler than a database.')],
    auth: [t('None', 'The site is public.')],
    apis: [t('Email service', 'Delivers contact form messages.')] },
  { name: 'Web application', keys: [],
    users: ['The people the app is built for', 'An admin who maintains the content'],
    features: ['create and view the main records', 'search and filter them', 'edit and delete them', 'work well on mobile'],
    frontend: [t('React with TypeScript', 'Typed components make the project easier to grow.'), t('Tailwind CSS', 'Fast, consistent styling.')],
    backend: [t('Node.js with Express', 'Small, well-known and easy to deploy.')],
    database: [t('PostgreSQL', 'A dependable default for structured data.')],
    auth: [t('Auth.js, only if accounts are needed', 'Skip it for a public or single-user app.')],
    apis: [t('Add only when a feature needs one', 'Fewer integrations means fewer things that can break.')] },
]

const list = (xs: string[]): Item[] => xs.map(label => ({ label }))
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function generatePlan(description: string): Plan {
  const text = description.toLowerCase()
  const score = (x: Template) => x.keys.filter(k => (k === 'ai' ? /\bai\b/.test(text) : text.includes(k))).length
  const best = [...TEMPLATES.slice(0, -1)].sort((a, b) => score(b) - score(a))[0]
  const tpl = score(best) > 0 ? best : TEMPLATES[TEMPLATES.length - 1]
  const brief = description.trim().replace(/\s+/g, ' ')
  const hasDb = !tpl.database[0].label.startsWith('None')
  const sec = (heading: string, items: Item[], code = false): Section => ({ heading, items, code })

  return { name: tpl.name, stages: [
    { id: 1, title: 'Requirement analysis', sections: [
      sec('Project overview', [{ label: brief.length > 160 ? brief.slice(0, 160) + '…' : brief }, { label: `Closest project type: ${tpl.name}` }]),
      sec('Target users', list(tpl.users)),
      sec('Main features', list(tpl.features.map(cap))),
      sec('Functional requirements', list(tpl.features.map(f => `Users can ${f}.`))) ] },
    { id: 2, title: 'Technology stack', sections: [
      sec('Frontend', tpl.frontend), sec('Backend', tpl.backend), sec('Database', tpl.database),
      sec('Authentication', tpl.auth), sec('APIs and integrations', tpl.apis) ] },
    { id: 3, title: 'Development planning', sections: [
      sec('Project architecture', list(['Pages and routes live in the app folder', 'Reusable components hold the interface', 'Business logic sits in a lib folder, away from the UI', 'Data access goes through one module so storage can change later'])),
      sec('Suggested folder structure', list(['src/', '  app/         pages and routes', '  components/  reusable UI', '  lib/         types, helpers, logic', '  data/        sample data']), true),
      sec('Development phases', list(['Phase 1: setup, layout and navigation', 'Phase 2: build the core features', 'Phase 3: add data storage', 'Phase 4: loading, empty and error states, responsive polish', 'Phase 5: testing and deployment'])),
      sec('Important considerations', list(['Build the smallest working version first', 'Design for mobile screens first', 'Validate every form input', 'Keep secrets in environment variables'])) ] },
    { id: 4, title: 'Testing', sections: [
      sec('Recommended approach', list(['Unit tests for logic with Vitest or Jest', 'Component tests with React Testing Library', 'Manual run-through of each main flow on desktop and mobile'])),
      sec('Functional testing', list(tpl.features.map(f => `Check that users can ${f}`))),
      sec('Error handling', list(['Show clear messages for empty, invalid and failed states', 'Never leave a screen blank when something fails'])),
      sec('Basic security', list(['Validate input on the server as well as the browser', 'Never put API keys in frontend code', 'Use HTTPS and keep dependencies updated'])) ] },
    { id: 5, title: 'Deployment', sections: [
      sec('Hosting', [t('Vercel', 'Built by the Next.js team and has a free tier for small projects.')]),
      sec('Database hosting', hasDb ? [t('Neon or Supabase', 'Managed PostgreSQL with free tiers.')] : [{ label: 'No database to host for this project' }]),
      sec('Environment configuration', list(['Keep secrets in .env.local and never commit it', 'Add the same variables in the hosting dashboard'])),
      sec('Deployment checklist', list(['Production build passes', 'Lint passes', 'Environment variables are set', 'Main flows tested on mobile', 'All links and forms work'])) ] },
  ] }
}
