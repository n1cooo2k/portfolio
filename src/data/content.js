const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export const icon = (slug) => `${DEVICON}/${slug}.svg`

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const PROFILE = {
  name: 'Nicolas Gonzalez Alfaro',
  role: 'Software Engineer · Data Analyst',
  location: 'Alajuela, Costa Rica',
  email: 'Nicolas2107CR@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nicolas-gonzalez-alfaro-6a07962a5',
  github: 'https://github.com/n1cooo2k',

  // === Animated 3D avatar (.glb) ===
  // Make a stylized cartoon version of yourself from a selfie:
  //   1. Go to https://meshy.ai (or https://tripo3d.ai) — free tier
  //   2. Image-to-3D: upload a clear front-facing selfie -> generate
  //   3. Auto-rig, then add a subtle looping animation (idle / wave / greeting)
  //   4. Export as GLB (with animation) and download
  //   5. Drop it in public/ (e.g. public/avatar.glb) and set: avatarUrl: '/avatar.glb'
  // The hero plays the baked animation automatically. A hosted .glb URL also
  // works. While empty / unreachable, it falls back to your photo (same drop-in).
  avatarUrl: '/avatar.glb',

  // Attribution for the 3D model (Sketchfab free models are usually CC BY).
  // Set to null if you use your own / a CC0 model.
  avatarCredit: {
    text: '3D robot by ndnguyen3d (CC BY) · Sketchfab',
    href: 'https://sketchfab.com/3d-models/robot-no1-rigged-animated-9f8f0c6fc1ce4fc08e19ead884ee4b98',
  },

  // Hero — the "why", first person, not a job description
  hero: {
    greeting: "Hi, I'm Nicolas",
    headline: ['I build the bridge', 'between data and people.'],
    why: "What pulls me in isn't the code itself — it's the moment a tangled spreadsheet turns into a clear answer, or a blank screen becomes something people actually rely on every day. I love living between raw numbers and real users, and shipping the thing that makes a decision obvious.",
  },

  // About — bio
  bio: [
    `Software Engineer and BI Data Analyst based in Costa Rica, open to international relocation (Europe, USA, Canada). Systems Engineering student with 2+ years of experience at Kyndryl in IT Operations and Technical Support. Certified BI Data Analyst (Codecademy).`,
    `Fluent in English and Spanish. US B1/B2 visa holder. Happiest when I'm turning messy data into something useful and building full-stack apps people enjoy using.`,
  ],
}

// Ambient background kanji — meaningful characters rendered large and very faint.
// Each: { char, romaji, meaning } — used purely as atmosphere, never as UI copy.
export const KANJI = [
  { char: '創', romaji: 'sō', meaning: 'to create' },
  { char: '挑戦', romaji: 'chōsen', meaning: 'challenge' },
  { char: '情熱', romaji: 'jōnetsu', meaning: 'passion' },
  { char: '成長', romaji: 'seichō', meaning: 'growth' },
  { char: '革新', romaji: 'kakushin', meaning: 'innovation' },
  { char: '道', romaji: 'michi', meaning: 'the path' },
  { char: '探求', romaji: 'tankyū', meaning: 'pursuit' },
  { char: '未来', romaji: 'mirai', meaning: 'the future' },
]

export const STACK = [
  {
    title: 'FULL STACK DEVELOPMENT',
    accent: 'teal',
    groups: [
      {
        label: 'Frontend',
        skills: [
          { name: 'React', slug: 'react/react-original' },
          { name: 'JavaScript', slug: 'javascript/javascript-original' },
          { name: 'HTML', slug: 'html5/html5-original' },
          { name: 'CSS', slug: 'css3/css3-original' },
          { name: 'Tailwind CSS', slug: 'tailwindcss/tailwindcss-original' },
        ],
      },
      {
        label: 'Backend',
        skills: [
          { name: 'Python', slug: 'python/python-original' },
          { name: 'Node.js', slug: 'nodejs/nodejs-original' },
        ],
      },
      {
        label: 'Databases',
        skills: [
          { name: 'PostgreSQL', slug: 'postgresql/postgresql-original' },
          { name: 'SQL', slug: 'azuresqldatabase/azuresqldatabase-original' },
          { name: 'Supabase', slug: 'supabase/supabase-original' },
        ],
      },
      {
        label: 'Tools',
        skills: [
          { name: 'Git', slug: 'git/git-original' },
          { name: 'GitHub', slug: 'github/github-original' },
          { name: 'REST APIs' },
          { name: 'Vite', slug: 'vitejs/vitejs-original' },
        ],
      },
    ],
  },
  {
    title: 'DATA ANALYTICS',
    accent: 'gold',
    groups: [
      {
        label: 'Languages',
        skills: [
          { name: 'Python', slug: 'python/python-original' },
          { name: 'Pandas', slug: 'pandas/pandas-original' },
          { name: 'NumPy', slug: 'numpy/numpy-original' },
          { name: 'SQL', slug: 'azuresqldatabase/azuresqldatabase-original' },
        ],
      },
      {
        label: 'Visualization',
        skills: [
          { name: 'Tableau' },
          { name: 'Power BI' },
          { name: 'Matplotlib', slug: 'matplotlib/matplotlib-original' },
          { name: 'Seaborn' },
          { name: 'Recharts' },
        ],
      },
      {
        label: 'BI Tools',
        skills: [{ name: 'Excel' }, { name: 'PapaParse' }],
      },
      {
        label: 'Platforms',
        skills: [
          { name: 'Supabase', slug: 'supabase/supabase-original' },
          { name: 'ServiceNow' },
        ],
      },
    ],
  },
  {
    title: 'IT OPERATIONS',
    accent: 'mist',
    groups: [
      {
        label: 'Enterprise',
        skills: [
          { name: 'Mainframe (z/OS)' },
          { name: 'Control-M' },
          { name: 'SAP' },
          { name: 'CCNA Networking' },
          { name: 'Technical Documentation' },
        ],
      },
    ],
  },
]

export const PROJECTS = [
  {
    title: 'Job Application Tracker Dashboard',
    description:
      'Full-stack dashboard to track international job applications with real-time analytics. Built with React, Supabase auth, and Recharts. Features kanban-style status tracking, charts by country and timeline, and CSV export.',
    tags: ['React', 'Supabase', 'Recharts', 'Tailwind', 'Vite'],
    github: 'https://github.com/n1cooo2k/job-tracker',
    demo: 'https://job-tracker-two-topaz.vercel.app/login',
    image: '/projects/job-tracker.png',
    art: 'kanban',
  },
  {
    title: 'CSV Data Analyzer Tool',
    description:
      'Browser-based data analysis tool that parses any CSV file and auto-generates statistical summaries, data quality reports, and interactive visualizations. Inspired by real data analyst work in production environments.',
    tags: ['React', 'PapaParse', 'Recharts', 'Tailwind', 'Vite'],
    github: 'https://github.com/n1cooo2k/csv-analyzer',
    demo: 'https://csv-analyzer-ten.vercel.app',
    image: '/projects/csv-analyzer.png',
    art: 'chart',
  },
  /*
   * To add a new project, copy this template:
   * {
   *   title: 'Project Name',
   *   description: 'Short description of what it does.',
   *   tags: ['React', '...'],
   *   github: 'https://github.com/...',
   *   demo: 'https://...',
   *   image: '/projects/my-screenshot.png', // drop the file in public/projects/
   *   art: 'chart' | 'kanban', // SVG fallback if image is missing
   * },
   */
]
