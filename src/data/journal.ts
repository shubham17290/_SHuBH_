import type { JournalEntry } from '../types';

/**
 * Engineering journal registry — the single source of truth for the
 * Journal page (rendered in registry order; drafts are not shown).
 * Articles are written from verified project work only; each entry's
 * claims trace back to the corresponding project registry entry.
 */
export const journalEntries: readonly JournalEntry[] = [
  {
    id: 'orb-os-supabase-rls',
    slug: 'orb-os-supabase-rls',
    title: 'Securing ORB OS with Supabase Row Level Security',
    excerpt:
      'ORB OS keeps a user\'s goals, tasks, habits and notes in Supabase. Here is why I pushed authorization down into Postgres with Row Level Security instead of trusting only the app layer.',
    publishedAt: '2026-12-25',
    tags: ['Supabase', 'Next.js', 'Security'],
    readingTimeMinutes: 4,
    status: 'published',
    body: [
      'ORB OS started as a simple idea: one personal operating system for goals, milestones, Kanban tasks, planning, habit streaks and notes. The moment those features became accounts with private data, the interesting engineering question stopped being "how do I show this row?" and became "how do I guarantee only its owner can ever see it?"',
      'My first instinct, like most developers, was to check ownership in application code before returning anything. That works until a query path forgets the check — a new API route, a direct PostgREST request, a future feature added in a hurry. Application-level checks are a convention; one missed line and the data leaks. I wanted a guarantee that did not depend on every future line of code being perfect.',
      'That is what Row Level Security gives you in Postgres. With RLS enabled on a table, every query — issued by the app, the Supabase client libraries, or anything else holding the database credentials — is filtered by policies written in SQL. In ORB OS the policies are written around the authenticated Supabase user, so a row is only visible and writable when it belongs to the signed-in user making the request. Even if a component accidentally requests too much data, the database itself refuses to hand it over.',
      'The same principle shaped the AI feature. ORB OS includes a Google Gemini assistant, but it is deliberately human-in-the-loop: the assistant can propose a change, yet nothing is persisted until the user explicitly approves it. Security and AI features taught me the same lesson from opposite sides — never let a convenient layer become the only line of defence. The database enforces privacy; the approval step enforces consent.',
      'If I were starting this again, I would write the policies before the first feature, not after. It is far easier to reason about access when the schema, the auth identity and the visibility rules are designed together, and it makes every later feature safer by default. RLS is not glamour work, but it is the reason I can trust my own app with real personal data.',
    ],
    takeaways: [
      'Authorization in application code alone is a convention; RLS makes it a database guarantee.',
      'Design auth identity, schema and visibility policies together, before building features.',
      'Keep AI assistants human-in-the-loop: propose first, persist only after approval.',
    ],
  },
  {
    id: 'blogspace-testing',
    slug: 'blogspace-testing',
    title: 'BlogSpace: 125 Automated Tests and What They Taught Me',
    excerpt:
      'BlogSpace pairs a React frontend with a decoupled Express API. Shipping 125 passing automated tests — 91 backend and 34 frontend — changed how I think about refactoring.',
    publishedAt: '2026-12-25',
    tags: ['Testing', 'Express', 'React'],
    readingTimeMinutes: 4,
    status: 'published',
    body: [
      'BlogSpace is a full-stack blogging platform with a deliberately decoupled shape: a React and Vite frontend talks to a Node.js and Express REST API deployed as Vercel Serverless Functions, with Supabase providing authentication and PostgreSQL persistence, and JWT verification on the backend. That separation is clean, but it also means the contract between frontend and backend can break in quiet ways — a renamed field here, a changed status code there — exactly the class of bug manual testing misses.',
      'So the project carries 125 passing automated tests: 91 covering the backend API and 34 covering the frontend. The backend suite is where most of the value lives. It exercises the API as a contract — creating and reading posts, authenticating requests, and rejecting what should be rejected — so that when I refactor a route or change how tokens are verified, the tests tell me immediately whether behaviour changed or only implementation did.',
      'The frontend tests cover the other half of the contract: how the interface behaves with the data the API actually returns. Component tests are less glamorous than end-to-end demos, but they catch the embarrassing class of bugs — a form that submits the wrong shape, a list that renders incorrectly for empty data — in milliseconds, locally, every run.',
      'One design choice made this practical: a local JSON development mode alongside the real Supabase-backed configuration. When everyday development and testing do not depend on a live hosted database, the suite stays fast, deterministic and free to run anywhere. Tests that need network access or shared state tend to become tests nobody runs.',
      'The honest lesson is not the number 125. It is that I now refactor without fear. When a test fails, I learn something specific; when the suite passes, I can change internals with confidence. For a student project that matters just as much as any feature, because the codebase keeps evolving long after the first demo.',
    ],
    takeaways: [
      'Test the API contract, not just the happy path — that is where decoupled apps break.',
      'A local, deterministic data mode makes the test suite fast enough to actually run.',
      'Passing tests are permission to refactor; failing tests are free debugging.',
    ],
  },
  {
    id: 'newsguard-ai',
    slug: 'newsguard-ai',
    title: 'NewsGuard AI: TF-IDF and Logistic Regression for Fake News Detection',
    excerpt:
      'Built as my IBM PBEL final project, NewsGuard AI classifies news articles as real or fake with TF-IDF features and a Scikit-learn logistic regression model served through Flask.',
    publishedAt: '2026-12-25',
    tags: ['Python', 'Machine Learning', 'NLP'],
    readingTimeMinutes: 4,
    status: 'published',
    body: [
      'NewsGuard AI was my final project for the IBM Project-Based Experiential Learning virtual internship, and it tackled a problem I had watched play out in my own feeds: false news travels faster than the truth because it is written to be shared, not to be accurate. The question I set myself was narrow and testable — can a classical machine learning pipeline tell real articles from fake ones well enough to be useful as a first signal?',
      'The pipeline starts with text. Raw article text is cleaned and normalized, then converted into numbers with TF-IDF vectorization. TF-IDF is a beautifully simple idea: a word matters more to a document\'s meaning when it is distinctive to that document, and matters less when it appears everywhere. Multiplying term frequency by inverse document frequency turns an article into a weighted feature vector that a classifier can actually learn from.',
      'On top of those features sits a Scikit-learn logistic regression model. Logistic regression is often the first model people skip on the way to something fancier, but for text classification it is a strong, interpretable baseline: it learns which weighted terms push an article toward "real" or "fake", and its output can be read as a probability rather than a black-box verdict. The trained model is then served through a Flask backend, so anyone can paste in an article and get a prediction in real time.',
      'Building it taught me the unglamorous truth about applied ML: the model was the easy part. The real work was data cleaning, consistent preprocessing between training and serving, and making sure the exact same transformation pipeline was applied at prediction time. Most "the model doesn\'t work" bugs in projects like this are actually pipeline mismatches, not algorithm failures.',
      'It also taught me the limits of the approach. A classifier learns patterns from its training data — styles, sources and phrasing — not ground truth. NewsGuard is best understood as a signal that helps a reader pause and verify, not as an oracle. That honesty about limitations is now something I carry into every AI feature I build, from this project to the human-in-the-loop assistant in ORB OS.',
    ],
    takeaways: [
      'TF-IDF turns raw text into weighted features where distinctive words matter most.',
      'Logistic regression is a strong, interpretable baseline for text classification.',
      'Most ML bugs are pipeline mismatches between training and serving — guard the preprocessing.',
      'A prediction is a signal to verify, never a substitute for verification.',
    ],
  },
];
