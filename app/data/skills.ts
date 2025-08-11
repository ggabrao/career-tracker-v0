export type SkillLevel = "starter" | "junior" | "mid" | "senior"

export interface Skill {
  id: string
  title: string
  description: string
  importance: "high" | "medium" | "low"
}

export interface LevelData {
  description: string
  hardSkills: Skill[]
  softSkills: Skill[]
}

export const skillsData: Record<SkillLevel, LevelData> = {
  starter: {
    description: "Building foundational knowledge in React and web development fundamentals.",
    hardSkills: [
      {
        id: "html-css",
        title: "HTML & CSS Fundamentals",
        description: "Basic HTML structure and CSS styling, including flexbox and grid layout systems",
        importance: "high",
      },
      {
        id: "javascript-basics",
        title: "JavaScript Basics",
        description: "Variables, functions, arrays, objects, and basic DOM manipulation",
        importance: "high",
      },
      {
        id: "react-basics",
        title: "React Fundamentals",
        description: "Components, JSX, props, state, and basic event handling",
        importance: "high",
      },
      {
        id: "git-basics",
        title: "Git Version Control",
        description: "Basic git commands: clone, add, commit, push, pull",
        importance: "high",
      },
      {
        id: "npm-basics",
        title: "NPM Package Management",
        description: "Installing packages, understanding package.json, basic scripts",
        importance: "medium",
      },
      {
        id: "dev-tools",
        title: "Browser Developer Tools",
        description: "Using console, inspecting elements, debugging basic issues",
        importance: "medium",
      },
      {
        id: "programming-intro",
        title: "Programming Introduction",
        description: "Understanding how the internet works, IDEs, AI tools, and the difference between frameworks and libraries",
        importance: "high",
      },
      {
        id: "programming-logic",
        title: "Programming Logic",
        description: "Basic programming concepts: variables, conditionals, loops, functions, and problem-solving approaches",
        importance: "high",
      },
      {
        id: "semantic-html",
        title: "Semantic HTML",
        description: "Using meaningful HTML elements (header, nav, main, article, section) for better structure and accessibility",
        importance: "high",
      },
      {
        id: "responsive-design",
        title: "Responsive Design",
        description: "Mobile-first approach, media queries, and flexible layouts",
        importance: "medium",
      },
      {
        id: "web-standards-accessibility",
        title: "Web Standards & Accessibility",
        description: "Basic WCAG guidelines, semantic markup, alt text, and inclusive design principles",
        importance: "medium",
      },
    ],
    softSkills: [
      {
        id: "learning-mindset",
        title: "Growth Mindset",
        description: "Willingness to learn, ask questions, and embrace challenges",
        importance: "high",
      },
      {
        id: "basic-communication",
        title: "Basic Communication",
        description: "Ability to ask for help and explain simple technical concepts",
        importance: "high",
      },
      {
        id: "time-management",
        title: "Time Management",
        description: "Managing learning schedule and meeting basic deadlines",
        importance: "medium",
      },
      {
        id: "attention-detail",
        title: "Attention to Detail",
        description: "Careful code review and catching basic syntax errors",
        importance: "medium",
      },
    ],
  },
  junior: {
    description: "Developing practical skills and gaining confidence in React development with Next.js basics.",
    hardSkills: [
      {
        id: "react-hooks",
        title: "React Hooks",
        description: "useState, useEffect, useContext, and custom hooks",
        importance: "high",
      },
      {
        id: "nextjs-basics",
        title: "Next.js Fundamentals",
        description: "Pages router, routing, basic API routes, and deployment",
        importance: "high",
      },
      {
        id: "typescript-basics",
        title: "TypeScript Basics",
        description: "Basic types, interfaces, and type annotations",
        importance: "high",
      },
      {
        id: "css-frameworks",
        title: "CSS Frameworks",
        description: "Tailwind CSS or styled-components for efficient styling",
        importance: "medium",
      },
      {
        id: "api-integration",
        title: "API Integration",
        description: "Fetch data from REST APIs, handle loading and error states",
        importance: "high",
      },
      {
        id: "form-handling",
        title: "Form Handling",
        description: "Controlled components, form validation, and submission",
        importance: "medium",
      }
    ],
    softSkills: [
      {
        id: "code-review",
        title: "Code Review Participation",
        description: "Giving and receiving constructive feedback on code",
        importance: "high",
      },
      {
        id: "problem-solving",
        title: "Problem Solving",
        description: "Breaking down problems and finding solutions independently",
        importance: "high",
      },
      {
        id: "team-collaboration",
        title: "Team Collaboration",
        description: "Working effectively with other developers and stakeholders",
        importance: "high",
      },
      {
        id: "documentation",
        title: "Documentation Skills",
        description: "Writing clear README files and code comments",
        importance: "medium",
      },
      {
        id: "agile-basics",
        title: "Agile Methodology",
        description: "Understanding sprints, standups, and basic project management",
        importance: "medium",
      },
    ],
  },
  mid: {
    description: "Mastering advanced React patterns and Next.js features while taking on more complex projects.",
    hardSkills: [
      {
        id: "nextjs-app-router",
        title: "Next.js App Router",
        description: "Server components, layouts, loading states, and new routing paradigms",
        importance: "high",
      },
      {
        id: "advanced-typescript",
        title: "Advanced TypeScript",
        description: "Generics, utility types, advanced patterns, and type safety",
        importance: "high",
      },
      {
        id: "state-management",
        title: "State Management",
        description: "Zustand, Redux Toolkit, or Context API for complex state",
        importance: "high",
      },
      {
        id: "testing",
        title: "Testing",
        description: "Jest, React Testing Library, unit and integration tests",
        importance: "high",
      },
      {
        id: "performance-optimization",
        title: "Performance Optimization",
        description: "Code splitting, lazy loading, memoization, and Core Web Vitals",
        importance: "high",
      },
      {
        id: "database-integration",
        title: "Database Integration",
        description: "Working with databases, ORMs, and data modeling",
        importance: "medium",
      },
      {
        id: "authentication",
        title: "Authentication & Authorization",
        description: "JWT, OAuth, NextAuth.js, and security best practices",
        importance: "medium",
      },
      {
        id: "deployment-ci-cd",
        title: "Deployment & CI/CD",
        description: "Vercel, GitHub Actions, environment management",
        importance: "medium",
      },
    ],
    softSkills: [
      {
        id: "mentoring",
        title: "Mentoring Junior Developers",
        description: "Guiding and supporting less experienced team members",
        importance: "high",
      },
      {
        id: "technical-communication",
        title: "Technical Communication",
        description: "Explaining complex concepts to both technical and non-technical audiences",
        importance: "high",
      },
      {
        id: "project-planning",
        title: "Project Planning",
        description: "Breaking down features, estimating effort, and managing timelines",
        importance: "high",
      },
      {
        id: "code-architecture",
        title: "Code Architecture",
        description: "Designing maintainable and scalable code structures",
        importance: "high",
      },
      {
        id: "stakeholder-management",
        title: "Stakeholder Management",
        description: "Working with product managers, designers, and business stakeholders",
        importance: "medium",
      },
    ],
  },
  senior: {
    description: "Leading technical decisions, architecting scalable solutions, and driving team excellence.",
    hardSkills: [
      {
        id: "system-design",
        title: "System Design & Architecture",
        description: "Designing scalable, maintainable systems and making architectural decisions",
        importance: "high",
      },
      {
        id: "advanced-nextjs",
        title: "Advanced Next.js Patterns",
        description: "Server actions, streaming, advanced caching, and edge functions",
        importance: "high",
      },
      {
        id: "micro-frontends",
        title: "Micro-frontends",
        description: "Module federation, monorepo management, and distributed architectures",
        importance: "medium",
      },
      {
        id: "advanced-performance",
        title: "Advanced Performance",
        description: "Bundle analysis, advanced optimization techniques, and monitoring",
        importance: "high",
      },
      {
        id: "security",
        title: "Security Best Practices",
        description: "OWASP guidelines, secure coding practices, and vulnerability assessment",
        importance: "high",
      },
      {
        id: "devops",
        title: "DevOps & Infrastructure",
        description: "Docker, monitoring, logging, and infrastructure as code",
        importance: "medium",
      },
      {
        id: "advanced-testing",
        title: "Advanced Testing Strategies",
        description: "E2E testing, visual regression, performance testing, and test automation",
        importance: "medium",
      },
      {
        id: "advanced-web-standards",
        title: "Advanced Web Standards",
        description: "Progressive enhancement, web components, service workers, and cutting-edge web APIs",
        importance: "medium",
      },
    ],
    softSkills: [
      {
        id: "technical-leadership",
        title: "Technical Leadership",
        description: "Leading technical decisions, setting standards, and driving best practices",
        importance: "high",
      },
      {
        id: "strategic-thinking",
        title: "Strategic Thinking",
        description: "Long-term planning, technology roadmaps, and business alignment",
        importance: "high",
      },
      {
        id: "cross-team-collaboration",
        title: "Cross-team Collaboration",
        description: "Working across departments and influencing without authority",
        importance: "high",
      },
      {
        id: "hiring-interviewing",
        title: "Hiring & Interviewing",
        description: "Technical interviews, candidate evaluation, and team building",
        importance: "medium",
      },
      {
        id: "knowledge-sharing",
        title: "Knowledge Sharing",
        description: "Tech talks, documentation, and building learning culture",
        importance: "high",
      },
      {
        id: "innovation",
        title: "Innovation & Research",
        description: "Staying current with technology trends and driving innovation",
        importance: "medium",
      },
    ],
  },
}
