import type { Skill, SkillCategory } from '../types';

/**
 * Skill registries — drawn strictly from verified projects, coursework,
 * and IBM AI virtual internship experience. No unverified proficiency
 * percentages are stored or displayed.
 */
export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    description: 'Core programming, scripting, and markup languages used in coursework and projects.',
  },
  {
    id: 'frontend',
    name: 'Frontend & UI',
    description: 'Interfaces, component libraries, and client-side frameworks across web apps.',
  },
  {
    id: 'backend',
    name: 'Backend & APIs',
    description: 'Server logic, REST APIs, authentication, and background services.',
  },
  {
    id: 'data',
    name: 'Databases & ORMs',
    description: 'Relational and document databases, auth policies, and query layers.',
  },
  {
    id: 'ai-ml',
    name: 'AI, ML & Data',
    description: 'Classical ML, exploratory data analysis, NLP pipelines, and LLM API integrations.',
  },
  {
    id: 'tools',
    name: 'Tools & Core CS',
    description: 'Version control, deployment, testing frameworks, and computer science fundamentals.',
  },
];

const skill = (id: string, name: string, categoryId: string): Skill => ({ id, name, categoryId });

export const skills: readonly Skill[] = [
  // Languages
  skill('javascript', 'JavaScript (ES6+)', 'languages'),
  skill('typescript', 'TypeScript', 'languages'),
  skill('python', 'Python', 'languages'),
  skill('cpp', 'C++', 'languages'),
  skill('c', 'C', 'languages'),
  skill('sql', 'SQL', 'languages'),
  skill('html', 'HTML5', 'languages'),
  skill('css', 'CSS3', 'languages'),

  // Frontend & UI
  skill('react', 'React.js', 'frontend'),
  skill('nextjs', 'Next.js', 'frontend'),
  skill('vue3', 'Vue.js', 'frontend'),
  skill('vuetify', 'Vuetify', 'frontend'),
  skill('tailwind', 'Tailwind CSS', 'frontend'),
  skill('shadcn-ui', 'shadcn/ui', 'frontend'),
  skill('vite', 'Vite', 'frontend'),
  skill('bootstrap', 'Bootstrap 5', 'frontend'),
  skill('ejs', 'EJS', 'frontend'),
  skill('cytoscape', 'Cytoscape.js', 'frontend'),

  // Backend & APIs
  skill('nodejs', 'Node.js', 'backend'),
  skill('express', 'Express.js', 'backend'),
  skill('rest-apis', 'RESTful APIs', 'backend'),
  skill('fastapi', 'FastAPI', 'backend'),
  skill('flask', 'Flask', 'backend'),
  skill('asyncio', 'asyncio', 'backend'),
  skill('jwt', 'JWT Auth', 'backend'),
  skill('supabase-auth-rls', 'Supabase Auth & RLS', 'backend'),
  skill('sqlalchemy', 'SQLAlchemy', 'backend'),
  skill('telegram-bot-api', 'Telegram Bot API', 'backend'),

  // Databases & ORMs
  skill('postgresql', 'PostgreSQL', 'data'),
  skill('supabase', 'Supabase', 'data'),
  skill('mongodb', 'MongoDB', 'data'),
  skill('mongoose', 'Mongoose ODM', 'data'),
  skill('mysql', 'MySQL', 'data'),
  skill('sqlite', 'SQLite', 'data'),
  skill('redis', 'Redis', 'data'),
  skill('prisma', 'Prisma', 'data'),
  skill('drizzle', 'Drizzle ORM', 'data'),

  // AI, ML & Data
  skill('scikit-learn', 'Scikit-learn', 'ai-ml'),
  skill('pandas', 'Pandas', 'ai-ml'),
  skill('numpy', 'NumPy', 'ai-ml'),
  skill('matplotlib', 'Matplotlib', 'ai-ml'),
  skill('nlp-tfidf', 'NLP & TF-IDF', 'ai-ml'),
  skill('eda', 'Exploratory Data Analysis', 'ai-ml'),
  skill('logistic-regression', 'Logistic Regression', 'ai-ml'),
  skill('gemini-api', 'Google Gemini API', 'ai-ml'),
  skill('openai', 'OpenAI API', 'ai-ml'),
  skill('anthropic', 'Anthropic API', 'ai-ml'),
  skill('openrouter', 'OpenRouter', 'ai-ml'),
  skill('yolov8', 'YOLOv8', 'ai-ml'),
  skill('opencv', 'OpenCV', 'ai-ml'),

  // Tools & Quality — from PREPForge and the other verified project
  // stacks (actual test tooling used: Vitest, Playwright, pytest).
  skill('git', 'Git', 'tools'),
  skill('github', 'GitHub', 'tools'),
  skill('docker', 'Docker', 'tools'),
  skill('vercel', 'Vercel', 'tools'),
  skill('postman', 'Postman', 'tools'),
  skill('linux', 'Linux', 'tools'),
  skill('vitest', 'Vitest', 'tools'),
  skill('playwright', 'Playwright', 'tools'),
  skill('pytest', 'pytest', 'tools'),
  skill('zod', 'Zod', 'tools'),
  skill('joi', 'Joi', 'tools'),
  skill('dsa', 'Data Structures & Algorithms', 'tools'),
  skill('oop', 'OOP', 'tools'),
  skill('dbms', 'DBMS', 'tools'),
  skill('os', 'Operating Systems', 'tools'),
];
