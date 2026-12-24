import type { Project } from '../types';

/**
 * Project registry — verified public repositories only.
 * Each entry is backed by a public GitHub URL, and live links are included
 * only where the deployed application was confirmed reachable.
 */
export const projects: readonly Project[] = [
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
    ],
    status: 'in-progress',
    featured: true,
  },
  {
    id: 'quest',
    slug: 'quest',
    title: 'Quest',
    summary:
      'A productivity and study companion designed to help users organize learning activities and manage their study workflow.',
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
    featured: true,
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
    featured: true,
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
    featured: true,
  },
  {
    id: 'newsguard-ai',
    slug: 'newsguard-ai',
    title: 'NewsGuard AI',
    summary:
      'An AI-powered fake news detection application that analyzes news articles using Natural Language Processing and machine learning.',
    description:
      'Developed as the IBM PBEL Final Project. Processes article text with NLP preprocessing, TF-IDF feature extraction, and a Logistic Regression classifier to predict whether news is real or fake, served through a Flask web interface.',
    category: 'AI / Machine Learning',
    stack: [
      'Python',
      'Flask',
      'Scikit-learn',
      'NumPy',
      'TF-IDF',
      'Logistic Regression',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    status: 'completed',
    featured: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/shubham17290/NewsGurd' },
      { label: 'Live Demo', url: 'https://fake-news-detector-ten-orcin.vercel.app/' },
    ],
  },
  {
    id: 'blogspace',
    slug: 'blogspace',
    title: 'BlogSpace',
    summary:
      'A full-stack blogging platform designed for creating, publishing and managing digital content.',
    description:
      'React and Vite frontend with a Node.js/Express REST API deployed on Vercel Serverless functions. Uses Supabase Auth and PostgreSQL in production, with JWT verification on the backend.',
    category: 'Web Development / Full Stack',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'PostgreSQL'],
    status: 'completed',
    featured: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/shubham17290/BlogSpace' },
      { label: 'Live Demo', url: 'https://blogspace-rouge.vercel.app/' },
    ],
  },
  {
    id: 'ai-telegram-assistant',
    slug: 'ai-telegram-assistant',
    title: 'AI Telegram Assistant',
    summary:
      'An AI-powered Telegram bot supporting conversational memory, persistent chat history and administrative operations.',
    description:
      'Python Telegram bot with streaming AI responses, multi-turn context, history persistence, per-user rate limiting, spam detection, secret redaction in logs, and admin commands. Uses async SQLAlchemy with SQLite or PostgreSQL and ships with Docker support.',
    category: 'AI / Automation',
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
    featured: true,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/AI-TELEGRAM-ASSISTANT' }],
  },
  {
    id: 'pingo',
    slug: 'pingo',
    title: 'PinGo',
    summary:
      'A travel accommodation discovery and listing platform with an AI-powered travel assistant.',
    description:
      'Browse, search, sort, and manage accommodation listings with full CRUD, Joi server-side validation, MongoDB/Mongoose persistence, EJS views, a localStorage wishlist, and an OpenRouter-backed Travel Buddy grounded in real listings.',
    category: 'Web Development / Full Stack',
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Bootstrap', 'Joi', 'OpenRouter'],
    featured: true,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/PinGo' }],
  },
  {
    id: 'ai-criminal-network-analysis-system',
    slug: 'ai-criminal-network-analysis-system',
    title: 'AI-Powered Criminal Network Analysis System',
    summary:
      'An investigative network analysis platform designed to visualize relationships and identify patterns across connected data.',
    description:
      'Fork of mauryashivi199-ui/AI-Criminal-Network-Analysis-System for Smart India Hackathon 2026 (SIH26189). Includes a FastAPI/NetworkX graph service with sample datasets and a React/Cytoscape.js dashboard; documented capabilities are not verified as production functionality.',
    category: 'AI / Cybersecurity',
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
    title: 'VisionX',
    summary:
      'A computer vision platform for object detection, multi-object tracking and intelligent visual analytics.',
    description:
      'Fork of vincenzo-afk/VisionX. Implements YOLOv8 inference, ByteTrack/BoT-SORT tracking, region and line-crossing counting, a FastAPI backend with SQLite persistence, and a web operator dashboard. No live deployment verified.',
    category: 'AI / Computer Vision',
    stack: [
      'Python',
      'FastAPI',
      'YOLOv8',
      'ByteTrack',
      'BoT-SORT',
      'OpenCV',
      'SQLite',
    ],
    featured: true,
    links: [{ label: 'GitHub', url: 'https://github.com/shubham17290/VisionX' }],
  },
];
