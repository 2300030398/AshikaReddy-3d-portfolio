export const PROFILE = {
  fullName: 'M.V Ashika Reddy',
  shortName: 'Ashika Reddy',
  greeting: "Hi, I'm Ashika Reddy",
  headline: 'AI & Machine Learning Enthusiast | Full-Stack Developer',
  quote: '"I build intelligent digital experiences that solve real-world problems."',
  location: 'Nellore, Andhra Pradesh, India',
  university: 'KL University',
  degree: 'B.Tech in Computer Science Engineering',
  cgpa: '9.77 / 10',
  gradYears: '2023 – 2027',
  email: 'ashikareddymajjiga@gmail.com',
  phone: '+91 8919554943',
  links: {
    linkedin: 'https://www.linkedin.com/in/venkata-ashika-reddy/',
    github: 'https://github.com/2300030398',
    leetcode: 'https://leetcode.com/u/KLU_2300030398/',
    codechef: 'https://www.codechef.com/users/kle2300030398',
    portfolio: 'https://ashikareddy-3d-portfolio.onrender.com',
  },
  summary:
    'Computer Science and Engineering student with a 9.77/10 CGPA, strong problem-solving and analytical skills, and hands-on proficiency in Python, SQL, Django, PostgreSQL, and full-stack web development. Passionate about building AI-powered web applications, Machine Learning systems, Exploratory Data Analysis (EDA), and exploring Cybersecurity to craft scalable, reliable digital solutions.',
  images: {
    fullBodyReal: '/images/ashika-fullbody-real.jpg',
    portraitReal: '/images/ashika-portrait-real.jpg',
    optionalGlbModel: '/models/ashika.glb',
  },
  resumeUrl: '/resume/Ashika_Reddy_Resume.pdf',
  resumeFileName: 'M_V_Ashika_Reddy_Resume.pdf',
};

export const HERO_STATS = [
  { label: 'B.Tech CSE CGPA', value: '9.77/10', accent: 'gold' },
  { label: 'AI & Full-Stack Builds', value: '3 Flagship', accent: 'emerald' },
  { label: 'AI Academy Trainee', value: 'Calibo AI', accent: 'gold' },
  { label: 'Leadership Role', value: 'Group Captain', accent: 'emerald' },
];

export const INTEREST_PILLARS = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & ML',
    description:
      'Building predictive models with Scikit-learn, exploring ANNs, and engineering Generative AI solutions powered by Gemini API & prompt engineering.',
    accent: 'gold',
    tags: ['Gemini API', 'Scikit-learn', 'ANN', 'LLMs'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description:
      'Architecting end-to-end Django & PostgreSQL applications, async Celery/Redis pipelines, and responsive modern frontend interfaces.',
    accent: 'emerald',
    tags: ['Django', 'PostgreSQL', 'Python', 'JavaScript'],
  },
  {
    id: 'data',
    title: 'Data Analysis & EDA',
    description:
      'Turning raw datasets into clear visual intelligence using NumPy, Pandas, Matplotlib, and Seaborn to uncover patterns that guide product decisions.',
    accent: 'gold',
    tags: ['Pandas', 'NumPy', 'EDA', 'Forecasting'],
  },
  {
    id: 'cyber',
    title: 'Cybersecurity & Reliability',
    description:
      'Focused on role-based access control, secure payment verification flows, resilient architectures, and writing trustworthy production code.',
    accent: 'emerald',
    tags: ['RBAC', 'Validation', 'SQL', 'OOP'],
  },
];

export const SKILLS = [
  { name: 'Python', category: 'Languages', level: 94, color: 'gold', note: 'Core language for AI, ML, Django & automation' },
  { name: 'SQL', category: 'Languages', level: 90, color: 'gold', note: 'Complex joins, indexing & analytical querying' },
  { name: 'Django', category: 'Web & Backend', level: 91, color: 'emerald', note: 'Full-stack apps, ORM, RBAC & dashboards' },
  { name: 'PostgreSQL', category: 'Web & Backend', level: 88, color: 'gold', note: 'Relational schema design & production DBs' },
  { name: 'HTML', category: 'Frontend', level: 92, color: 'emerald', note: 'Semantic accessible layouts & structure' },
  { name: 'CSS', category: 'Frontend', level: 89, color: 'gold', note: 'Responsive design, glass UI & animations' },
  { name: 'JavaScript', category: 'Frontend', level: 85, color: 'emerald', note: 'Interactive UI flows, async APIs & DOM' },
  { name: 'Machine Learning', category: 'AI & Data', level: 86, color: 'emerald', note: 'Random Forest, regression & ANN foundations' },
  { name: 'Data Analysis', category: 'AI & Data', level: 88, color: 'gold', note: 'NumPy, Pandas, Matplotlib & Seaborn pipelines' },
  { name: 'EDA', category: 'AI & Data', level: 87, color: 'emerald', note: 'Exploratory insights & feature storytelling' },
  { name: 'Generative AI', category: 'AI & Data', level: 90, color: 'gold', note: 'Gemini API, prompt engineering & LLM apps' },
  { name: 'GitHub', category: 'Tools', level: 88, color: 'emerald', note: 'Version control, collaboration & CI workflows' },
];

export const INTRO_CHAPTERS = [
  {
    id: 'greeting',
    start: 0,
    end: 5,
    label: '01 • Introduction',
    title: "Hi, I'm Ashika Reddy",
    highlight: "I'm from Nellore, Andhra Pradesh",
    body: 'Computer Science & Engineering student at KL University (9.77 / 10 CGPA), passionate about turning ideas into intelligent digital experiences.',
    accent: 'gold',
  },
  {
    id: 'fullstack',
    start: 5,
    end: 10,
    label: '02 • Full-Stack Engineering',
    title: 'Scalable Web Architecture',
    highlight: 'Python • Django • PostgreSQL • SQL • JavaScript',
    body: 'Building end-to-end production platforms with clean relational databases, role-based dashboards, and asynchronous Celery & Redis workflows.',
    accent: 'emerald',
  },
  {
    id: 'ai-data',
    start: 10,
    end: 15,
    label: '03 • AI & Data Intelligence',
    title: 'Machine Learning & Generative AI',
    highlight: 'Scikit-learn • Gemini API • EDA • Data Analysis',
    body: 'Combining Exploratory Data Analysis, forecasting models, and LLM prompt engineering through intensive training at Calibo AI Academy.',
    accent: 'gold',
  },
  {
    id: 'projects',
    start: 15,
    end: 20,
    label: '04 • Real-World Impact',
    title: 'Flagship AI Applications',
    highlight: 'VIYYALAVARI VINDHU • RecruitAI • GigShield AI',
    body: 'Creator of AI-powered restaurant & recruitment platforms, and Frontend Developer for GigShield AI — protecting delivery workers with intelligent UI.',
    accent: 'emerald',
  },
];

export const INTRO_VIDEO_URL = '/videos/ashika-intro.mp4';

export const EXTRA_STACK = [
  'NumPy',
  'Pandas',
  'Matplotlib',
  'Seaborn',
  'Scikit-learn',
  'Celery',
  'Redis',
  'Gemini API',
  'Prompt Engineering',
  'Data Structures & Algorithms',
  'OOP',
  'ANN',
  'React',
];

export const SKILL_CATEGORIES = ['All', 'Languages', 'Web & Backend', 'Frontend', 'AI & Data', 'Tools'];

export const PROJECTS = [
  {
    id: 'viyyalavari-vindhu',
    number: '01',
    title: 'VIYYALAVARI VINDHU',
    subtitle: 'AI-Powered Restaurant Management System',
    role: 'Full-Stack & ML Developer',
    year: '2026',
    accent: 'gold',
    previewType: 'restaurant',
    description:
      'A comprehensive AI-powered restaurant management platform combining Django, PostgreSQL, a Gemini Smart Assistant, UPI payment verification, customer loyalty, and Scikit-learn sales forecasting.',
    highlights: [
      'Developed an AI-powered restaurant system using Django, Python, and PostgreSQL.',
      'Integrated a Gemini-powered AI Smart Assistant for intelligent dining & operational support.',
      'Implemented menu management, ordering, inventory tracking, UPI payment verification, and customer loyalty.',
      'Built separate Customer and Manager dashboards for sales analytics and restaurant operations.',
      'Trained a Random Forest Regressor (Scikit-learn) for ML-based sales forecasting using synthetic data.',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Gemini AI', 'Scikit-learn', 'Random Forest', 'Analytics'],
    sourceUrl:
      'https://github.com/2300030398/AshikaReddy_2300030398_01-12-26_ML_MiniProject_VIYYALAVARI_VINDHU_RestaurentManagement.git',
    liveUrl: 'https://ashikareddy-2300030398-01-12-26-ml-fx05.onrender.com/',
    metrics: [
      { label: 'ML Model', value: 'Random Forest' },
      { label: 'AI Layer', value: 'Gemini Assistant' },
      { label: 'Portals', value: 'Customer + Manager' },
    ],
  },
  {
    id: 'recruit-ai',
    number: '02',
    title: 'RecruitAI',
    subtitle: 'AI-Powered Resume Screening Platform',
    role: 'Full-Stack & AI Developer',
    year: '2026',
    accent: 'emerald',
    previewType: 'recruit',
    description:
      'An automated recruitment intelligence platform featuring PDF resume parsing, AI skill extraction, candidate ranking, asynchronous Celery/Redis task processing, and Gemini-generated outreach emails.',
    highlights: [
      'Engineered an AI-powered resume screening platform using Python, Django, PostgreSQL, Celery, and Redis.',
      'Built a PDF resume parser with automated AI-based skill extraction and candidate match ranking.',
      'Integrated Google Gemini API for deep resume analysis and personalized recruitment email generation.',
      'Designed role-based dashboards with asynchronous background processing for high responsiveness.',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Celery', 'Redis', 'Google Gemini API', 'PDF Parsing', 'RBAC'],
    sourceUrl: 'https://github.com/2300030398/resume-screening-.git',
    liveUrl: 'https://recuritai.onrender.com',
    metrics: [
      { label: 'Queue Engine', value: 'Celery + Redis' },
      { label: 'Automation', value: 'Email + Ranking' },
      { label: 'AI Engine', value: 'Gemini API' },
    ],
  },
  {
    id: 'gigshield-ai',
    number: '03',
    title: 'GigShield AI',
    subtitle: 'AI-Driven Insurance Platform for Delivery Workers',
    role: 'Frontend Developer',
    year: '2026',
    accent: 'gold',
    previewType: 'gigshield',
    description:
      'An AI-driven parametric insurance platform designed to deliver real-time risk monitoring, weekly income protection, and automated claim processing for gig economy delivery workers.',
    highlights: [
      'Served as Frontend Developer crafting an intuitive, responsive, and high-trust insurance interface.',
      'Built interactive UI dashboards for real-time risk monitoring across weather and zone hazards.',
      'Designed clear income protection coverage cards and automated claim status tracking workflows.',
      'Focused on crisp visual hierarchy, accessibility, and seamless user journeys for delivery partners.',
    ],
    techStack: ['Frontend Architecture', 'HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Dashboard UX'],
    sourceUrl: 'https://github.com/2300030398',
    liveUrl: null,
    isProfileLink: true,
    metrics: [
      { label: 'My Role', value: 'Frontend Developer' },
      { label: 'Core Focus', value: 'Risk & Protection UI' },
      { label: 'Workflow', value: 'Auto Claim Tracking' },
    ],
  },
];

export const JOURNEY_TIMELINE = [
  {
    id: 'viyyalavari-2026',
    period: '2026',
    badge: 'Flagship Build',
    title: 'VIYYALAVARI VINDHU — AI Restaurant Management',
    organization: 'Full-Stack & ML Developer (Django • PostgreSQL • Scikit-learn)',
    accent: 'gold',
    description:
      'Built a complete AI-powered restaurant management platform with a Gemini Smart Assistant, menu/order/inventory workflows, UPI payment verification, customer loyalty, sales dashboards, and Random Forest sales forecasting.',
  },
  {
    id: 'recruit-ai-2026',
    period: '2026',
    badge: 'Flagship Build',
    title: 'RecruitAI — AI Resume Screening Platform',
    organization: 'Full-Stack & AI Developer (Django • Celery • Redis • Gemini)',
    accent: 'emerald',
    description:
      'Engineered an automated recruitment platform featuring PDF resume parsing, AI-based skill extraction, candidate match ranking, role-based dashboards, async background processing, and Gemini-generated outreach emails.',
  },
  {
    id: 'gigshield-ai-2026',
    period: '2026',
    badge: 'Flagship Build',
    title: 'GigShield AI — Delivery Worker Insurance Platform',
    organization: 'Frontend Developer (HTML • CSS • JavaScript • Dashboard UX)',
    accent: 'gold',
    description:
      'Served as Frontend Developer for an AI-driven insurance platform providing real-time risk monitoring, weekly income protection dashboards, and automated claim tracking workflows for delivery workers.',
  },
  {
    id: 'manthan',
    period: 'October Edition',
    badge: 'Hackathon',
    title: 'MANTHAN – Mini AI Hackathon',
    organization: 'Organized by Calibo AI Academy',
    accent: 'emerald',
    description:
      'Competed in rapid AI prototyping, demonstrating creativity, initiative, and practical engineering to design real-world AI-driven solutions under time constraints.',
  },
  {
    id: 'calibo',
    period: '2025 – Present',
    badge: 'AI Training',
    title: 'AI & Generative AI Intensive Training',
    organization: 'Calibo AI Academy',
    accent: 'gold',
    description:
      'Hands-on training focused on Generative AI, Machine Learning algorithms, Prompt Engineering, LLM workflows, and end-to-end AI application engineering.',
  },
  {
    id: 'dsa-leadership',
    period: '2024 – 2025',
    badge: 'Training & Leadership',
    title: 'DSA Program & Group Captain',
    organization: 'GradsKey & Academic Teams',
    accent: 'emerald',
    description:
      'Completed a structured Data Structures & Algorithms training program by GradsKey. Served as Group Captain, coordinating team activities and fostering collaborative delivery.',
  },
  {
    id: 'klu',
    period: '2023 – 2027',
    badge: 'Education',
    title: 'B.Tech in Computer Science Engineering',
    organization: 'KL University — CGPA: 9.77 / 10',
    accent: 'gold',
    description:
      'Maintaining academic excellence (9.77/10 CGPA) alongside active competitive coding on LeetCode & CodeChef and Cambridge Linguaskill Certification (CEFR B1).',
  },
  {
    id: 'narayana-inter',
    period: '2021 – 2023',
    badge: 'Education',
    title: 'Intermediate Education',
    organization: 'Narayana IIT College — 90%',
    accent: 'emerald',
    description:
      'Built strong mathematical, logical, and analytical foundations essential for Computer Science, Machine Learning, and quantitative problem solving.',
  },
  {
    id: 'narayana-school',
    period: '2020 – 2021',
    badge: 'Education',
    title: 'Secondary School Education',
    organization: 'Narayana School — 99%',
    accent: 'gold',
    description:
      'Graduated with a 99% score, establishing early discipline, curiosity, and consistent academic excellence.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Cambridge Linguaskill Certification',
    detail: 'CEFR Level B1 — Professional English Proficiency',
    badge: 'Verified Credential',
  },
  {
    title: 'Data Structures & Algorithms',
    detail: 'Structured training program by GradsKey',
    badge: 'Core CS',
  },
  {
    title: 'MANTHAN – Mini AI Hackathon',
    detail: 'Participant — Calibo AI Academy (October Edition)',
    badge: 'Hackathon',
  },
  {
    title: 'Group Captain Leadership',
    detail: 'Led team collaboration, coordination & shared goals',
    badge: 'Leadership',
  },
];
