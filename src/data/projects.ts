import type { Project } from '../types';

/**
 * Project registry — verified public repositories and live deployments.
 * Each original project is backed by a verified GitHub repository, and
 * live links are included only where the deployed URL was confirmed in
 * verified project records.
 */
export const projects: readonly Project[] = [
  {
    id: 'orbos',
    slug: 'orbos',
    title: 'ORB OS',
    summary:
      'Personal Operating System & productivity workspace unifying goals, milestones, Kanban tasks, planner, habit streaks, notes, insights, and a human-in-the-loop Gemini AI assistant.',
    description:
      'Full-stack application built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui, backed by Supabase PostgreSQL, Auth, and Row Level Security (RLS). Integrates Google Gemini AI with an explicit user-approval flow so proposed changes never persist without confirmation.',
    category: 'Full-Stack Development',
    role: 'Full-Stack Developer',
    year: 2026,
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'PostgreSQL',
      'Google Gemini API',
    ],
    status: 'completed',
    featured: true,
    links: [
      { label: 'Live Demo', url: 'https://orbos-pms-01.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/shubham17290/orbos-pms-01' },
    ],
  },
  {
    id: 'blogspace',
    slug: 'blogspace',
    title: 'BlogSpace',
    summary:
      'Production full-stack blogging platform pairing a React + Vite frontend with a decoupled Node.js/Express serverless REST API and 125 passing automated tests.',
    description:
      'React and Vite frontend with a decoupled Node.js + Express REST API deployed on Vercel Serverless Functions. Implements Supabase Auth and PostgreSQL persistence with backend JWT verification, local JSON development mode, and 125 passing automated tests (91 backend, 34 frontend).',
    category: 'Full-Stack Development',
    role: 'Full-Stack Developer',
    year: 2026,
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'JWT'],
    status: 'completed',
    featured: true,
    links: [
      { label: 'Live Demo', url: 'https://blogspace-rouge.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/shubham17290/BlogSpace' },
    ],
  },
  {
    id: 'studysync',
    slug: 'studysync',
    title: 'StudySync',
    summary:
      'End-to-end full-stack student productivity web application combining modular Vue.js/Vuetify study utilities with a JWT-authenticated Express and MongoDB API.',
    description:
      'Responsive dashboard featuring 5+ Vue.js and Vuetify utilities — Pomodoro timer, flashcards, notes, calculator, and to-do list — backed by Node.js and Express.js RESTful APIs with Mongoose schemas and stateless JWT authentication.',
    category: 'Full-Stack Development',
    role: 'Full-Stack Developer',
    year: 2026,
    stack: ['Vue 3', 'Vuetify', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    status: 'completed',
    featured: true,
    links: [{ label: 'Live Demo', url: 'https://study-sync-app.vercel.app' }],
  },
  {
    id: 'newsguard-ai',
    slug: 'newsguard-ai',
    title: 'NewsGuard AI',
    summary:
      'AI-powered fake news detection web application built as the IBM PBEL Final Project using NLP preprocessing, TF-IDF vectorization, and Scikit-learn classification.',
    description:
      'Developed as the IBM PBEL Final Project during the IBM AI Virtual Internship. Preprocesses news article text, extracts TF-IDF features, classifies articles as real or fake using a Scikit-learn Logistic Regression model, and serves real-time predictions through Flask on Vercel.',
    category: 'AI & Machine Learning',
    role: 'AI / ML Developer (IBM PBEL Final Project)',
    year: 2026,
    stack: [
      'Python',
      'Flask',
      'Scikit-learn',
      'NumPy',
      'TF-IDF',
      'Logistic Regression',
      'JavaScript',
    ],
    status: 'completed',
    featured: true,
    links: [
      { label: 'Live Demo', url: 'https://fake-news-detector-ten-orcin.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/shubham17290/NewsGurd' },
    ],
  },
  {
    id: 'ai-telegram-assistant',
    slug: 'ai-telegram-assistant',
    title: 'AI Telegram Assistant',
    summary:
      'Async Python Telegram bot with streaming LLM responses, persistent SQLAlchemy chat history, per-user rate limiting, spam detection, secret redaction, and Docker support.',
    description:
      'Python Telegram bot built with async SQLAlchemy (SQLite/PostgreSQL), multi-turn conversational memory, progressive backoff rate limiting, secret redaction in logs, admin commands, and containerised Docker deployment.',
    category: 'AI & Machine Learning',
    role: 'Backend / AI Developer',
    year: 2026,
    stack: [
      'Python',
      'Telegram Bot API',
      'SQLAlchemy',
      'SQLite',
      'PostgreSQL',
      'Docker',
      'OpenAI',
      'Anthropic',
    ],
    status: 'completed',
    featured: true,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/AI-TELEGRAM-ASSISTANT' }],
  },
  {
    id: 'pingo',
    slug: 'pingo',
    title: 'PinGo',
    summary:
      'Travel accommodation discovery and listing platform with full CRUD, Joi validation, MongoDB persistence, and an OpenRouter-backed AI Travel Buddy.',
    description:
      'Browse, search, sort, and manage accommodation listings with full CRUD, Joi server-side validation, MongoDB/Mongoose persistence, EJS views, a localStorage wishlist, and an OpenRouter-backed Travel Buddy grounded in real listings.',
    category: 'Full-Stack Development',
    role: 'Full-Stack Developer',
    year: 2025,
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Bootstrap', 'Joi', 'OpenRouter'],
    status: 'completed',
    featured: false,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/PinGo' }],
  },
  {
    id: 'prepforge',
    slug: 'prepforge',
    title: 'PREPForge',
    summary:
      'A GATE CS practice platform designed to support structured question practice, assessment and performance tracking.',
    description:
      'Server-side grading against versioned question snapshots, timed practice sessions, performance analytics, notes and bookmarks, and an administrative question-review workflow.',
    category: 'Full-Stack Development',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Vitest',
      'Playwright',
    ],
    status: 'in-progress',
    featured: false,
  },
  {
    id: 'quest',
    slug: 'quest',
    title: 'Quest',
    summary:
      'A productivity and study companion designed to help users organise learning activities and manage their study workflow.',
    description:
      'A study dashboard combining Pomodoro timing, to-do lists, study planning, flashcards, quizzes, goal and progress tracking, study groups, and AI chat assistance.',
    category: 'Full-Stack Development',
    stack: [
      'Vue 3',
      'Vuetify',
      'Vuex',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Gemini API',
    ],
    status: 'in-progress',
    featured: false,
  },
  {
    id: 'chronosmatch',
    slug: 'chronosmatch',
    title: 'ChronosMatch',
    summary:
      'A high-frequency trading matching engine simulation focused on order matching and exchange-style processing.',
    description:
      'A pure-Python limit-order book with price-time priority, partial fills, a zero-copy binary wire format, a TCP gateway with read-only HTTP observability, and trade persistence with snapshot recovery and benchmarks.',
    category: 'Systems Engineering',
    stack: ['Python', 'asyncio', 'FastAPI', 'Redis', 'pytest'],
    status: 'in-progress',
    featured: false,
  },
  {
    id: 'fitxguide',
    slug: 'fitxguide',
    title: 'FitXGuide',
    summary:
      'A fitness and sports application designed to support fitness-related workflows and user activities.',
    description:
      'Next.js frontend for activities, workouts, training plans, and progress tracking, backed by an Express/TypeScript API with authenticated sessions and incremental cloud state sync.',
    category: 'Full-Stack Development',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Drizzle ORM',
      'Zod',
    ],
    status: 'in-progress',
    featured: false,
  },
  {
    id: 'ai-criminal-network-analysis-system',
    slug: 'ai-criminal-network-analysis-system',
    title: 'AI-Powered Criminal Network Analysis System (SIH26189 Fork)',
    summary:
      'Collaborative hackathon project exploring graph-based investigative network analysis to visualise relationships across connected data.',
    description:
      'Smart India Hackathon 2026 (SIH26189) collaborative repository based on the mauryashivi199-ui fork: a FastAPI/NetworkX graph service with sample datasets and a React/Cytoscape.js dashboard for exploring relationship patterns.',
    category: 'AI & Machine Learning',
    role: 'Collaborator (Forked Repository)',
    stack: ['Python', 'FastAPI', 'NetworkX', 'React', 'Vite', 'Cytoscape.js'],
    status: 'in-progress',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/shubham17290/AI-Criminal-Network-Analysis-System',
      },
    ],
  },
  {
    id: 'visionx',
    slug: 'visionx',
    title: 'VisionX (Collaborative Fork)',
    summary:
      'Computer vision platform (collaborative fork) exploring object detection, multi-object tracking, and visual analytics.',
    description:
      'Based on the vincenzo-afk/VisionX fork: YOLOv8 inference, ByteTrack/BoT-SORT tracking, region and line-crossing counting, a FastAPI backend with SQLite persistence, and a web operator dashboard.',
    category: 'AI & Machine Learning',
    role: 'Collaborator (Forked Repository)',
    stack: [
      'Python',
      'FastAPI',
      'YOLOv8',
      'ByteTrack',
      'BoT-SORT',
      'OpenCV',
      'SQLite',
    ],
    featured: false,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/VisionX' }],
  },
];
