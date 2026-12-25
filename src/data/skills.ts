import type { Skill, SkillCategory } from '../types';

/**
 * Skill registries — every entry is drawn from the technology stacks in
 * the verified project registry (data/projects.ts): a technology is
 * listed here only because a showcased project uses it. No proficiency
 * levels are stored or displayed.
 */
export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend & UI',
    description: 'Interfaces, components and client-side state across framework and server-rendered stacks.',
  },
  {
    id: 'backend',
    name: 'Backend & APIs',
    description: 'Server logic, APIs, authentication and background processing.',
  },
  {
    id: 'data',
    name: 'Data & Databases',
    description: 'Relational, document and in-memory stores, plus the ORM/query layers above them.',
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    description: 'NLP/classical ML, LLM APIs and computer-vision systems built into shipped projects.',
  },
  {
    id: 'tools',
    name: 'Tools & Quality',
    description: 'Packaging, validation and automated testing used across the projects.',
  },
];

const skill = (id: string, name: string, categoryId: string): Skill => ({ id, name, categoryId });

export const skills: readonly Skill[] = [
  // Frontend & UI — from PREPForge, Quest, FitXGuide, NewsGuard AI,
  // BlogSpace, PinGo, AI-Criminal Network Analysis, VisionX stacks.
  skill('react', 'React', 'frontend'),
  skill('nextjs', 'Next.js', 'frontend'),
  skill('typescript', 'TypeScript', 'frontend'),
  skill('javascript', 'JavaScript', 'frontend'),
  skill('vue3', 'Vue 3', 'frontend'),
  skill('vuetify', 'Vuetify', 'frontend'),
  skill('vuex', 'Vuex', 'frontend'),
  skill('tailwind', 'Tailwind CSS', 'frontend'),
  skill('vite', 'Vite', 'frontend'),
  skill('html', 'HTML', 'frontend'),
  skill('css', 'CSS', 'frontend'),
  skill('ejs', 'EJS', 'frontend'),
  skill('bootstrap', 'Bootstrap', 'frontend'),
  skill('cytoscape', 'Cytoscape.js', 'frontend'),

  // Backend & APIs — from PREPForge, Quest, ChronosMatch, FitXGuide,
  // BlogSpace, PinGo, AI Telegram Assistant stacks.
  skill('nodejs', 'Node.js', 'backend'),
  skill('express', 'Express', 'backend'),
  skill('python', 'Python', 'backend'),
  skill('flask', 'Flask', 'backend'),
  skill('fastapi', 'FastAPI', 'backend'),
  skill('asyncio', 'asyncio', 'backend'),
  skill('jwt', 'JWT', 'backend'),
  skill('sqlalchemy', 'SQLAlchemy', 'backend'),
  skill('telegram-bot-api', 'Telegram Bot API', 'backend'),

  // Data & Databases — from PREPForge, Quest, ChronosMatch, FitXGuide,
  // BlogSpace, PinGo, AI Telegram Assistant stacks.
  skill('postgresql', 'PostgreSQL', 'data'),
  skill('mongodb', 'MongoDB', 'data'),
  skill('sqlite', 'SQLite', 'data'),
  skill('redis', 'Redis', 'data'),
  skill('prisma', 'Prisma', 'data'),
  skill('drizzle', 'Drizzle ORM', 'data'),
  skill('mongoose', 'Mongoose', 'data'),
  skill('supabase', 'Supabase', 'data'),

  // AI & Machine Learning — from NewsGuard AI, Quest, AI Telegram
  // Assistant, PinGo, AI-Criminal Network Analysis, VisionX stacks.
  skill('scikit-learn', 'Scikit-learn', 'ai-ml'),
  skill('tfidf', 'TF-IDF', 'ai-ml'),
  skill('logistic-regression', 'Logistic Regression', 'ai-ml'),
  skill('gemini-api', 'Gemini API', 'ai-ml'),
  skill('openai', 'OpenAI API', 'ai-ml'),
  skill('anthropic', 'Anthropic API', 'ai-ml'),
  skill('openrouter', 'OpenRouter', 'ai-ml'),
  skill('networkx', 'NetworkX', 'ai-ml'),
  skill('yolov8', 'YOLOv8', 'ai-ml'),
  skill('opencv', 'OpenCV', 'ai-ml'),
  skill('bytetrack', 'ByteTrack', 'ai-ml'),
  skill('botsort', 'BoT-SORT', 'ai-ml'),

  // Tools & Quality — from PREPForge, ChronosMatch, FitXGuide, PinGo,
  // AI Telegram Assistant stacks.
  skill('docker', 'Docker', 'tools'),
  skill('pytest', 'pytest', 'tools'),
  skill('vitest', 'Vitest', 'tools'),
  skill('playwright', 'Playwright', 'tools'),
  skill('zod', 'Zod', 'tools'),
  skill('joi', 'Joi', 'tools'),
];
