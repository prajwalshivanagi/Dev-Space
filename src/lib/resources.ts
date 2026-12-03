'use client'
import { useEffect, useState } from 'react'
import type { Resource } from './types'

const KEY = 'devspace-resources-v2'
type Row = [title: string, description: string, url: string, category: string, tech: string]

const ROWS: Row[] = [
  ['Next.js Documentation', 'Official guide to the App Router, data fetching and deployment.', 'https://nextjs.org/docs', 'Documentation', 'Next.js'],
  ['React Documentation', 'Components, state, hooks and the latest React features.', 'https://react.dev', 'Documentation', 'React'],
  ['TypeScript Handbook', 'Core concepts of types, interfaces and generics.', 'https://www.typescriptlang.org/docs/handbook/intro.html', 'Documentation', 'TypeScript'],
  ['Tailwind CSS Docs', 'Utility class reference with responsive design examples.', 'https://tailwindcss.com/docs', 'Documentation', 'Tailwind CSS'],
  ['MDN Web Docs', 'The reference for HTML, CSS and JavaScript.', 'https://developer.mozilla.org', 'Documentation', 'JavaScript'],
  ['Node.js API Docs', 'Official reference for built-in Node.js modules.', 'https://nodejs.org/docs/latest/api/', 'Documentation', 'Node.js'],
  ['Express Guide', 'Routing, middleware and error handling for Express.', 'https://expressjs.com', 'Documentation', 'Express'],
  ['PostgreSQL Documentation', 'Complete manual for the PostgreSQL database.', 'https://www.postgresql.org/docs/', 'Documentation', 'PostgreSQL'],
  ['MongoDB Documentation', 'Guides for documents, queries and Atlas hosting.', 'https://www.mongodb.com/docs/', 'Documentation', 'MongoDB'],
  ['Prisma Docs', 'Type-safe database access for Node.js and TypeScript.', 'https://www.prisma.io/docs', 'Documentation', 'Prisma'],
  ['Vercel Docs', 'Deploying and configuring Next.js projects on Vercel.', 'https://vercel.com/docs', 'Documentation', 'Vercel'],
  ['Docker Docs', 'Containers, images and Compose explained step by step.', 'https://docs.docker.com', 'Documentation', 'Docker'],
  ['Git Documentation', 'Reference and the free Pro Git book.', 'https://git-scm.com/doc', 'Documentation', 'Git'],
  ['GitHub Docs', 'Repositories, pull requests and Actions.', 'https://docs.github.com', 'Documentation', 'GitHub'],
  ['Auth.js Docs', 'Authentication for Next.js and other frameworks.', 'https://authjs.dev', 'Documentation', 'Auth.js'],
  ['Stripe Docs', 'Payments, checkout and webhooks.', 'https://stripe.com/docs', 'Documentation', 'Stripe'],
  ['Supabase Docs', 'Postgres database, auth and storage in one platform.', 'https://supabase.com/docs', 'Documentation', 'Supabase'],
  ['Firebase Docs', 'Hosting, authentication and cloud database guides.', 'https://firebase.google.com/docs', 'Documentation', 'Firebase'],
  ['Redis Docs', 'Caching, queues and data structures.', 'https://redis.io/docs/', 'Documentation', 'Redis'],
  ['Vite Guide', 'Fast project setup and build tooling.', 'https://vite.dev/guide/', 'Documentation', 'Vite'],
  ['Zod Docs', 'Schema validation for forms and API input.', 'https://zod.dev', 'Documentation', 'Zod'],
  ['TanStack Query', 'Fetching, caching and syncing server data in React.', 'https://tanstack.com/query/latest', 'Documentation', 'React'],
  ['Redux Toolkit', 'The recommended way to write Redux logic.', 'https://redux-toolkit.js.org', 'Documentation', 'Redux'],
  ['GraphQL Learn', 'Introduction to schemas, queries and resolvers.', 'https://graphql.org/learn/', 'Documentation', 'GraphQL'],
  ['FastAPI Docs', 'Modern Python framework for building APIs.', 'https://fastapi.tiangolo.com', 'Documentation', 'Python'],
  ['Django Docs', 'Full-featured Python web framework.', 'https://docs.djangoproject.com', 'Documentation', 'Django'],
  ['Vue.js Guide', 'Progressive framework for building interfaces.', 'https://vuejs.org/guide/introduction.html', 'Documentation', 'Vue'],
  ['Angular Docs', 'Google framework for large web applications.', 'https://angular.dev', 'Documentation', 'Angular'],
  ['OWASP Cheat Sheets', 'Practical security guidance for web developers.', 'https://cheatsheetseries.owasp.org', 'Documentation', 'Security'],
  ['Jest Docs', 'JavaScript testing framework with mocks and matchers.', 'https://jestjs.io/docs/getting-started', 'Documentation', 'Jest'],
  ['Vitest Docs', 'Fast unit testing built for Vite projects.', 'https://vitest.dev', 'Documentation', 'Vitest'],
  ['Playwright Docs', 'End-to-end browser testing across Chrome, Firefox and Safari.', 'https://playwright.dev', 'Documentation', 'Playwright'],
  ['Testing Library', 'Test React components the way users use them.', 'https://testing-library.com/docs/react-testing-library/intro/', 'Documentation', 'React'],
  ['React Learn', 'Interactive lessons on components, state and hooks.', 'https://react.dev/learn', 'Tutorial', 'React'],
  ['Learn Next.js', 'Official step-by-step course for building a Next.js app.', 'https://nextjs.org/learn', 'Tutorial', 'Next.js'],
  ['TypeScript in 5 Minutes', 'A fast start for JavaScript developers.', 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html', 'Tutorial', 'TypeScript'],
  ['freeCodeCamp', 'Free lessons and projects across web development.', 'https://www.freecodecamp.org', 'Tutorial', 'JavaScript'],
  ['The Odin Project', 'Full free curriculum from basics to full stack.', 'https://www.theodinproject.com', 'Tutorial', 'Full Stack'],
  ['JavaScript.info', 'The modern JavaScript tutorial, from basics to advanced.', 'https://javascript.info', 'Tutorial', 'JavaScript'],
  ['Eloquent JavaScript', 'Free online book on programming with JavaScript.', 'https://eloquentjavascript.net', 'Tutorial', 'JavaScript'],
  ['web.dev Learn', 'Google courses on CSS, accessibility and performance.', 'https://web.dev/learn', 'Tutorial', 'Web'],
  ['Full Stack Open', 'University course on React, Node, GraphQL and TypeScript.', 'https://fullstackopen.com/en/', 'Tutorial', 'Full Stack'],
  ['Learn Git Branching', 'Visual, interactive way to learn Git.', 'https://learngitbranching.js.org', 'Tutorial', 'Git'],
  ['Flexbox Froggy', 'A game for learning CSS flexbox.', 'https://flexboxfroggy.com', 'Tutorial', 'CSS'],
  ['CSS Grid Garden', 'A game for learning CSS grid.', 'https://cssgridgarden.com', 'Tutorial', 'CSS'],
  ['CSS-Tricks', 'Articles and guides on every CSS topic.', 'https://css-tricks.com', 'Tutorial', 'CSS'],
  ['SQLBolt', 'Interactive SQL lessons in the browser.', 'https://sqlbolt.com', 'Tutorial', 'SQL'],
  ['Frontend Mentor', 'Real design challenges to build and practise.', 'https://www.frontendmentor.io', 'Tutorial', 'Frontend'],
  ['Patterns.dev', 'Design and rendering patterns for modern web apps.', 'https://www.patterns.dev', 'Tutorial', 'JavaScript'],
  ['The Missing Semester', 'MIT course on the command line, Git and tooling.', 'https://missing.csail.mit.edu', 'Tutorial', 'Tooling'],
  ['Exercism', 'Free coding exercises with mentor feedback.', 'https://exercism.org', 'Tutorial', 'Programming'],
  ['Web Accessibility Course', 'Learn to build interfaces everyone can use.', 'https://web.dev/learn/accessibility', 'Tutorial', 'Accessibility'],
  ['Kent C. Dodds Blog', 'Articles on React, testing and software craft.', 'https://kentcdodds.com/blog', 'Tutorial', 'React'],
  ['Excalidraw', 'Free whiteboard for sketching wireframes and architecture.', 'https://excalidraw.com', 'Tool', 'Diagramming'],
  ['Figma', 'Collaborative interface design and prototyping.', 'https://www.figma.com', 'Tool', 'Design'],
  ['Visual Studio Code', 'Popular free code editor with a huge extension library.', 'https://code.visualstudio.com', 'Tool', 'Editor'],
  ['Postman', 'Build, test and document API requests.', 'https://www.postman.com', 'Tool', 'API'],
  ['Hoppscotch', 'Open source, browser-based API client.', 'https://hoppscotch.io', 'Tool', 'API'],
  ['DevDocs', 'Fast searchable docs for many languages in one place.', 'https://devdocs.io', 'Tool', 'Reference'],
  ['Can I use', 'Browser support tables for web features.', 'https://caniuse.com', 'Tool', 'Browsers'],
  ['Regex101', 'Build and debug regular expressions.', 'https://regex101.com', 'Tool', 'Regex'],
  ['Prettier', 'Opinionated code formatter.', 'https://prettier.io', 'Tool', 'Formatting'],
  ['ESLint', 'Find and fix problems in JavaScript and TypeScript.', 'https://eslint.org', 'Tool', 'ESLint'],
  ['Lighthouse', 'Audit performance, accessibility and SEO.', 'https://developer.chrome.com/docs/lighthouse', 'Tool', 'Performance'],
  ['Bundlephobia', 'Check the size cost of npm packages.', 'https://bundlephobia.com', 'Tool', 'npm'],
  ['Mermaid', 'Draw diagrams and flowcharts from text.', 'https://mermaid.js.org', 'Tool', 'Diagramming'],
  ['diagrams.net', 'Free diagramming tool for flowcharts and ER diagrams.', 'https://app.diagrams.net', 'Tool', 'Diagramming'],
  ['Netlify', 'Free hosting for static and frontend projects.', 'https://www.netlify.com', 'Tool', 'Hosting'],
  ['Render', 'Hosting for web services and databases.', 'https://render.com', 'Tool', 'Hosting'],
  ['Neon', 'Serverless PostgreSQL with a free tier.', 'https://neon.com', 'Tool', 'PostgreSQL'],
  ['JSON Crack', 'Visualise JSON as a graph.', 'https://jsoncrack.com', 'Tool', 'JSON'],
  ['Roadmap.sh', 'Step-by-step learning roadmaps for developer roles.', 'https://roadmap.sh', 'Course', 'General'],
  ['CS50', 'Harvard introduction to computer science, free online.', 'https://cs50.harvard.edu/x', 'Course', 'Computer Science'],
  ['Frontend Masters', 'In-depth video workshops on modern frontend.', 'https://frontendmasters.com', 'Course', 'Frontend'],
  ['Egghead', 'Short, focused video lessons for developers.', 'https://egghead.io', 'Course', 'JavaScript'],
  ['Scrimba', 'Interactive coding courses you can edit in the video.', 'https://scrimba.com', 'Course', 'JavaScript'],
  ['Total TypeScript', 'Tutorials and exercises to master TypeScript.', 'https://www.totaltypescript.com', 'Course', 'TypeScript'],
  ['Coursera', 'University courses on programming and software design.', 'https://www.coursera.org', 'Course', 'General'],
  ['Refactoring UI', 'Practical design tips for developers.', 'https://www.refactoringui.com', 'Design', 'UI'],
  ['Laws of UX', 'Principles that shape good user experience.', 'https://lawsofux.com', 'Design', 'UX'],
  ['Google Fonts', 'Free fonts for websites and apps.', 'https://fonts.google.com', 'Design', 'Typography'],
  ['Lucide Icons', 'Clean open source icon set.', 'https://lucide.dev', 'Design', 'Icons'],
  ['shadcn/ui', 'Accessible, customisable React components.', 'https://ui.shadcn.com', 'Design', 'React'],
  ['Radix UI', 'Unstyled, accessible component primitives.', 'https://www.radix-ui.com', 'Design', 'React'],
  ['Coolors', 'Generate and explore colour palettes.', 'https://coolors.co', 'Design', 'Colour'],
  ['WebAIM Contrast Checker', 'Check text and background colour contrast.', 'https://webaim.org/resources/contrastchecker/', 'Design', 'Accessibility'],
  ['Material Design 3', 'Google design system guidelines and components.', 'https://m3.material.io', 'Design', 'UI'],
  ['Nielsen Norman Group', 'Research-based articles on usability.', 'https://www.nngroup.com/articles/', 'Design', 'UX'],
  ['Mobbin', 'Real app screens for design inspiration.', 'https://mobbin.com', 'Design', 'UI'],
]

export const SAMPLE: Resource[] = ROWS.map(([title, description, url, category, tech], i) => ({
  id: `s${i + 1}`, title, description, url, category, tech,
}))

export function useResources() {
  const [items, setItems] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      setItems(raw ? (JSON.parse(raw) as Resource[]) : SAMPLE)
    } catch {
      setError('Saved resources could not be read, so sample resources are shown.')
      setItems(SAMPLE)
    }
    setLoading(false)
  }, [])
  const add = (item: Omit<Resource, 'id'>) => {
    const next = [{ ...item, id: String(Date.now()) }, ...items]
    setItems(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { setError('Could not save to this browser.') }
  }
  return { items, loading, error, add }
}
