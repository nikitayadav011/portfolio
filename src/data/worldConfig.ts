import type {
  ChapterMeta,
  InquiryType,
  Model3DConfig,
  PersonalInterest,
  PortraitSlot,
  ProjectItem,
  SkillNode,
  TimelineMilestone,
} from '../types/world';

const publicEmailEnv =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_PUBLIC_CONTACT_EMAIL
    ? String(import.meta.env.VITE_PUBLIC_CONTACT_EMAIL).trim()
    : 'nydostt@gmail.com';

export const INQUIRY_CATEGORIES: InquiryType[] = [
  'Job Opportunity',
  'Freelance Project',
  'Collaboration',
  'General Inquiry',
];

/**
 * Central configuration for NIKITA YADAV (NIKKSS) 3D Portfolio.
 */
export const worldConfig = {
  brand: {
    worldName: 'THE WORLD OF NIKKSS',
    monogram: 'NIKKSS',
    fullName: 'NIKITA YADAV',
    roleTitle: 'Creative Technology Enthusiast',
    heroSubtitle: 'AI · Python · Web Development · Immersive 3D & XR',
    tagline: 'Curious Mind. Creative Soul. Limitless Dreams.',
    supportingStatement: 'Think. Create. Experiment. Build.',
    hudLocationTag: 'JAIPUR, INDIA // COSMIC SECTOR 01',
  },

  model3D: {
    url: '/models/nikita-avatar.glb',
    useDraco: false,
    dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
    targetSize: 2.55,
  } satisfies Model3DConfig,

  chapters: [
    {
      id: 'home',
      number: '01',
      navLabel: 'HOME',
      showInTopNav: true,
      title: 'Start the Journey',
      subtitle: 'Deep-Blue Starfield & 3D Avatar',
      spatialCoord: '01 // THRESHOLD',
    },
    {
      id: 'about',
      number: '02',
      navLabel: 'ABOUT',
      showInTopNav: true,
      title: 'NIKITA YADAV',
      subtitle: 'Creative Technology Enthusiast',
      spatialCoord: '02 // OBSERVATORY',
    },
    {
      id: 'skills',
      number: '03',
      navLabel: 'SKILLS',
      showInTopNav: true,
      title: 'Technical Capability Matrix',
      subtitle: 'AI, Python, Web & Analytics',
      spatialCoord: '03 // NEURAL ORBIT',
    },
    {
      id: 'work',
      number: '04',
      navLabel: 'PROJECTS',
      showInTopNav: true,
      title: 'Built Experiences',
      subtitle: 'AR/3D, AI & XR Research',
      spatialCoord: '04 // GRID HORIZON',
    },
    {
      id: 'journey',
      number: '05',
      navLabel: 'JOURNEY',
      showInTopNav: true,
      title: 'Academic & XR Path',
      subtitle: 'BCA AI & Plinkmind',
      spatialCoord: '05 // CHRONO RAIL',
    },
    {
      id: 'interests',
      number: '06',
      navLabel: 'INTERESTS',
      showInTopNav: false,
      title: 'Personal Dimension',
      subtitle: 'Curiosity & Creative Balance',
      spatialCoord: '06 // HARMONICS',
    },
    {
      id: 'contact',
      number: '07',
      navLabel: 'CONTACT',
      showInTopNav: true,
      title: "LET'S BUILD SOMETHING MEANINGFUL.",
      subtitle: 'Hire Me & Direct Transmission',
      spatialCoord: '07 // LIGHT COLUMN',
    },
  ] satisfies ChapterMeta[],

  profile: {
    displayName: 'Nikkss',
    fullName: 'Nikita Yadav',
    roleTitle: 'Creative Technology Enthusiast',
    location: 'Jaipur, Rajasthan, India',
    education: 'BCA — Artificial Intelligence',
    college: 'Parishkar College of Global Excellence',
    graduationYear: '2025',
    quote: 'Curious Mind. Creative Soul. Limitless Dreams.',
    media: {
      primaryPortrait: {
        enabled: false,
        src: '/images/nikita-portrait.jpeg',
        alt: 'Nikita Yadav (Nikkss) professional portrait',
        label: 'PORTRAIT // NIKITA YADAV',
      } satisfies PortraitSlot,
      secondaryPortrait: {
        enabled: true,
        src: '/images/nikita-full.jpeg',
        alt: 'Nikita Yadav standing office portrait',
        label: 'OBSERVATORY // NIKITA YADAV',
      } satisfies PortraitSlot,
    },
    aboutParagraphs: [
      'I am Nikita Yadav, a BCA Artificial Intelligence graduate driven by a curiosity to build meaningful digital experiences where artificial intelligence, code, and spatial interfaces intersect.',
      'My technical focus centers on Python programming, Artificial Intelligence fundamentals, responsive web development, UI/UX design, data analytics, and clear technical communication.',
      'From planning and designing interactive AR/3D virtual try-on concepts to researching XR educational STEM simulations, I enjoy transforming ideas into working systems.',
    ],
  },

  /**
   * 7 core capabilities — strictly zero fabricated proficiency percentages or certifications.
   */
  skills: [
    {
      id: 'python',
      number: '01',
      name: 'Python',
      levelLabel: 'Beginner to Intermediate',
      category: 'PROGRAMMING',
      focus: 'Foundational programming logic, automation scripts, problem-solving, and AI experimentation.',
      orbitAngle: 0,
      orbitRadius: 1,
      elevation: 0.28,
      connections: ['ai', 'data-analytics', 'web-dev'],
    },
    {
      id: 'ai',
      number: '02',
      name: 'Artificial Intelligence',
      category: 'CORE DOMAIN',
      focus: 'BCA (AI) foundation applied to conceptual problem-solving, intelligent workflows, and emerging tools.',
      orbitAngle: 51,
      orbitRadius: 1.06,
      elevation: -0.18,
      connections: ['python', 'data-analytics', 'web-dev'],
    },
    {
      id: 'web-dev',
      number: '03',
      name: 'Web Development',
      category: 'ENGINEERING',
      focus: 'Building responsive, accessible single-page interfaces, interactive 3D scenes, and full-stack forms.',
      orbitAngle: 103,
      orbitRadius: 0.96,
      elevation: 0.3,
      connections: ['ui-ux', 'python'],
    },
    {
      id: 'ui-ux',
      number: '04',
      name: 'UI/UX and Design',
      category: 'INTERACTION',
      focus: 'Designing spatial hierarchy, thoughtful user journeys, wireframe architecture, and visual clarity.',
      orbitAngle: 154,
      orbitRadius: 1.05,
      elevation: -0.22,
      connections: ['web-dev', 'communication'],
    },
    {
      id: 'excel',
      number: '05',
      name: 'Excel',
      category: 'SPREADSHEETS',
      focus: 'Structured dataset organization, formula logic, cleaning tabular records, and reporting views.',
      orbitAngle: 206,
      orbitRadius: 0.95,
      elevation: 0.22,
      connections: ['data-analytics', 'communication'],
    },
    {
      id: 'data-analytics',
      number: '06',
      name: 'Data Analytics',
      category: 'INSIGHTS',
      focus: 'Exploring patterns, summarizing findings, and translating raw information into actionable understanding.',
      orbitAngle: 257,
      orbitRadius: 1.04,
      elevation: -0.16,
      connections: ['python', 'excel', 'ai'],
    },
    {
      id: 'communication',
      number: '07',
      name: 'Communication and Presentation',
      category: 'COLLABORATION',
      focus: 'Presenting technical concepts, research insights, and product narratives clearly to teams and stakeholders.',
      orbitAngle: 309,
      orbitRadius: 1,
      elevation: 0.14,
      connections: ['ui-ux', 'excel'],
    },
  ] satisfies SkillNode[],

  projects: [
    {
      id: 'glamify-mirror-me',
      number: '01',
      title: 'GLAMIFY MIRROR ME',
      category: 'Immersive AR & 3D Virtual Try-On',
      role: 'Complete Project Planning, Design & Development',
      environmentTag: 'ENV_01 // AR MIRROR & 3D SPATIAL TRY-ON',
      description:
        'An immersive AR and 3D virtual try-on experience bridging fashion, augmented reality concepts, and interactive web technology.',
      highlightsLabel: 'Contribution & Scope',
      highlights: [
        'Complete project planning & concept architecture',
        'UI/UX interface design & responsive web development',
        'Augmented Reality, Unity & 3D virtual try-on integration exploration',
      ],
      tags: ['Augmented Reality', '3D Virtual Try-On', 'Web Development', 'UI/UX Design', 'Unity Exploration'],
      visual: '/assets/projects/glamify-mirror-me/mirror-placeholder.svg',
      visualCaption: 'Project Stage 01 — Glamify Mirror Me conceptual AR & 3D stage.',
    },
    {
      id: 'ai-python-projects',
      number: '02',
      title: 'AI & PYTHON PROJECTS',
      category: 'Practical Learning & Technical Experiments',
      role: 'Developer & Researcher',
      environmentTag: 'ENV_02 // PYTHON LOGIC & AI EXPERIMENTS',
      description:
        'Practical learning, experiments, and coding projects involving Python programming, Artificial Intelligence concepts, and technology-driven problem solving.',
      highlightsLabel: 'Focus Areas',
      highlights: [
        'Python programming exercises & applied problem-solving scripts',
        'Artificial Intelligence concepts & hands-on learning experiments',
        'Public source repositories maintained on GitHub',
      ],
      tags: ['Python', 'Artificial Intelligence', 'Problem Solving', 'GitHub'],
      visual: '/assets/projects/ai-python/ai-python-placeholder.svg',
      visualCaption: 'Project Stage 02 — Practical AI & Python experimentation.',
      codeSnippet: `# Practical AI & Python Exploration\nmodules = [\n    "Python Fundamentals & Data Handling",\n    "Artificial Intelligence Concepts",\n    "Applied Problem-Solving Experiments",\n]\nfor item in modules:\n    print(f"Exploring -> {item}")`,
      externalLink: {
        label: 'Explore GitHub Repositories',
        url: 'https://github.com/nikitayadav011',
      },
    },
    {
      id: 'xr-learning-research',
      number: '03',
      title: 'XR LEARNING RESEARCH',
      category: 'Plinkmind Internship // Immersive Education',
      role: 'XR Learning Content and Research Intern — Plinkmind',
      environmentTag: 'ENV_03 // XR SIMULATION & STEM CONCEPTS',
      description:
        'XR learning content research, educational simulation concepts, and interactive STEM learning experiences explored during my internship at Plinkmind.',
      highlightsLabel: 'Research Focus',
      highlights: [
        'XR learning content research & structured educational material',
        'Educational simulation concepts for interactive STEM learning',
        'Digital education & immersive learning exploration',
      ],
      tags: ['XR Learning Content', 'Interactive STEM', 'Educational Simulations', 'Plinkmind'],
      visual: '/assets/projects/plinkmind-xr/plinkmind-xr-placeholder.svg',
      visualCaption: 'Project Stage 03 — Plinkmind XR educational simulation research.',
    },
  ] satisfies ProjectItem[],

  journey: [
    {
      id: 'milestone-bca',
      period: '2025',
      label: 'BCA in Artificial Intelligence',
      institution: 'Parishkar College of Global Excellence',
      summary:
        'Completed Bachelor of Computer Applications (Artificial Intelligence), building foundational knowledge in AI, programming, and computing.',
      realm: 'Academic Foundation',
    },
    {
      id: 'milestone-plinkmind',
      period: 'INTERNSHIP',
      label: 'XR Learning Content and Research Intern',
      institution: 'Plinkmind',
      summary:
        'Researched XR learning content, educational simulation concepts, and interactive STEM learning experiences.',
      realm: 'Immersive Education',
    },
    {
      id: 'milestone-ongoing',
      period: 'ONGOING',
      label: 'AI, Python, Web & Entrepreneurship',
      institution: 'Continuous Skill Building',
      summary:
        'Advancing practical projects across Python, Artificial Intelligence, modern web development, 3D interfaces, and building meaningful products.',
      realm: 'Future Builder',
    },
  ] satisfies TimelineMilestone[],

  /**
   * Secondary personal interests — intentionally restrained so technical skills & projects dominate.
   */
  interests: [
    {
      id: 'technology',
      title: 'Emerging Technology & AI',
      note: 'Exploring how AI, spatial web, and 3D interfaces turn concepts into usable tools.',
    },
    {
      id: 'creativity',
      title: 'Creative Design & Visuals',
      note: 'Balancing engineering logic with clean interaction aesthetics and storytelling.',
    },
    {
      id: 'dance',
      title: 'Dance & Expressive Rhythm',
      note: 'Creative movement beyond the screen that sharpens timing and focus.',
    },
    {
      id: 'learning',
      title: 'Continuous Learning & Entrepreneurship',
      note: 'Building independently, learning consistently, and solving real-world problems.',
    },
  ] satisfies PersonalInterest[],

  connect: {
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/nikitayadav011',
        url: 'https://github.com/nikitayadav011',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/nikitayadav01611',
        url: 'https://www.linkedin.com/in/nikitayadav01611/',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@the_nikitadiaries',
        url: 'https://www.instagram.com/the_nikitadiaries/',
      },
    ],
    emailAddress: publicEmailEnv,
    mailtoHref: `mailto:${publicEmailEnv}?subject=${encodeURIComponent(
      'Portfolio Inquiry - Nikita Yadav'
    )}`,
    contactApiEndpoint: '/api/contact',
  },
};
