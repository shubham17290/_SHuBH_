import type { ProfileData } from '../types';

/**
 * Verified profile registry for Shubham Maurya — single source of truth
 * for identity, contact channels, summary, and downloadable resume assets.
 * Every fact here has been cross-checked across verified records (uploaded
 * resume, GitHub, Supabase, and Gmail).
 */
export const profile: ProfileData = {
  name: 'Shubham Maurya',
  role: 'Full Stack & AI/ML Developer Intern',
  headline: 'MERN Stack · React.js · Next.js · Node.js · TypeScript · Applied AI',
  summary:
    'B.Tech Computer Science & Engineering undergraduate (AKTU, Expected 2027, CGPA: 8.26/10) with virtual AI internship experience at IBM and hands-on full-stack expertise across React.js, Next.js, Vue.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, and Supabase. Experienced in building and deploying responsive SPAs, RESTful APIs, JWT authentication, Row Level Security (RLS), automated test suites (125+ tests), and LLM-powered features.',
  location: 'Kanpur, Uttar Pradesh, India',
  availability: 'Open to Remote & Relocation',
  phone: '+91 87378 89954',
  email: 'smourya1046@gmail.com',
  portfolioUrl: 'https://shubham-maurya-seven.vercel.app',
  githubUrl: 'https://github.com/shubham17290',
  githubHandle: 'shubham17290',
  linkedinUrl: 'https://www.linkedin.com/in/shubham-maurya-99325b380/',
  linkedinLabel: 'linkedin.com/in/shubham-maurya-99325b380',
  leetcodeUrl: 'https://leetcode.com/u/algoXninja/',
  leetcodeHandle: 'algoXninja',
  dribbbleUrl: 'https://dribbble.com/smourya1046',
  cgpa: '8.26 / 10',
  resumeVariants: [
    {
      id: 'full-stack',
      label: 'Full Stack Developer Resume',
      targetAudience: 'Full Stack · MERN · React / Next.js · Node.js · TypeScript',
      description:
        'Lead variant highlighting ORB OS, BlogSpace (125 passing tests), StudySync, NewsGuard AI, and verified IBM AI virtual internship experience.',
      pdfPath: '/resume/Shubham_Maurya_Full_Stack_Developer_Resume.pdf',
      format: '1-Page A4 ATS PDF',
    },
    {
      id: 'software-ai',
      label: 'Software Engineering & AI/ML Resume',
      targetAudience: 'Software Engineering · Python · C++ DSA · Applied AI',
      description:
        'Lead variant emphasising Python/ML workflows, NewsGuard AI, ORB OS with human-in-the-loop Gemini AI, BlogSpace, and the async Python AI Telegram Assistant.',
      pdfPath: '/resume/Shubham_Maurya_Software_AI_Developer_Resume.pdf',
      format: '1-Page A4 ATS PDF',
    },
  ],
  atsTextPath: '/resume/Shubham_Maurya_Resume_ATS.txt',
} as const;
