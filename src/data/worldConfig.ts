import type {
  ChapterMeta,
  InquiryType,
  Model3DConfig,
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
 * Central configuration for NIKITA YADAV (NIKKSS) Digital Portfolio.
 */
export const worldConfig = {
  brand: {
    worldName: 'THE WORLD OF NIKKSS',
    monogram: 'NIKKSS',
    fullName: 'NIKITA YADAV',
    roleTitle: 'Creative Technology Enthusiast',
    heroStackLine: 'AI | PYTHON | WEB DEVELOPMENT | DIGITAL EXPERIENCES',
    motto: 'Think. Create. Experiment. Build.',
    tagline: 'Curious Mind. Creative Soul. Limitless Dreams.',
    hudLocationTag: 'JAIPUR, IN // 26.9124° N',
  },

  model3D: {
    url: '/models/nikita-avatar.glb',
    useDraco: false,
    dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
    targetSize: 2.55,
  } satisfies Model3DConfig,

  /**
   * 6 single-page continuous scroll sections matching navigation anchors 01 -> 06.
   */
  chapters: [
    {
      id: 'home',
      number: '01',
      navLabel: 'HOME',
      title: 'Opening Scene',
      subtitle: '3D Avatar & Identity',
      spatialCoord: '01 // HOME',
    },
    {
      id: 'about',
      number: '02',
      navLabel: 'ABOUT',
      title: 'About Nikita Yadav',
      subtitle: 'Education & Focus',
      spatialCoord: '02 // ABOUT',
    },
    {
      id: 'skills',
      number: '03',
      navLabel: 'SKILLS',
      title: 'Technical Skills Matrix',
      subtitle: 'Interactive Constellation',
      spatialCoord: '03 // SKILLS',
    },
    {
      id: 'projects',
      number: '04',
      navLabel: 'PROJECTS',
      title: 'Selected Projects',
      subtitle: 'AR/3D, AI & XR Research',
      spatialCoord: '04 // PROJECTS',
    },
    {
      id: 'journey',
      number: '05',
      navLabel: 'JOURNEY',
      title: 'Professional Journey',
      subtitle: 'BCA AI & Plinkmind',
      spatialCoord: '05 // JOURNEY',
    },
    {
      id: 'contact',
      number: '06',
      navLabel: 'CONTACT',
      title: "Let's Build Something Meaningful.",
      subtitle: 'Hire Me & Direct Contact',
      spatialCoord: '06 // CONTACT',
    },
  ] satisfies ChapterMeta[],

  profile: {
    displayName: 'NIKKSS',
    fullName: 'Nikita Yadav',
    roleTitle: 'Creative Technology Enthusiast',
    location: 'Jaipur, Rajasthan, India',
    education: 'BCA — Artificial Intelligence',
    college: 'Parishkar College of Global Excellence',
    graduationYear: '2025',
    tagline: 'Curious Mind. Creative Soul. Limitless Dreams.',
    aboutText:
      'I enjoy exploring technology, experimenting with ideas and building meaningful digital experiences. My interests include Artificial Intelligence, Python, web development, design and emerging technologies.',
    secondaryInterestsNote:
      'Beyond technology, I keep a balanced creative perspective through design exploration, dance, and continuous learning.',
    media: {
      primaryPortrait: {
        enabled: false,
        src: '/images/nikita-portrait.jpeg',
        alt: 'Nikita Yadav professional portrait',
        label: 'PORTRAIT_01 // NIKITA YADAV',
      } satisfies PortraitSlot,
      secondaryPortrait: {
        enabled: true,
        src: '/images/nikita-full.jpeg',
        alt: 'Nikita Yadav standing portrait',
        label: 'PROFILE // NIKITA YADAV',
      } satisfies PortraitSlot,
    },
  },

  /**
   * 7 core capabilities — strictly zero invented percentages or certifications.
   */
  skills: [
    {
      id: 'python',
      number: '01',
      name: 'Python',
      levelLabel: 'Beginner to Intermediate',
      category: 'PROGRAMMING',
      focus: 'Core programming logic, problem-solving scripts, data handling, and AI experimentation.',
      codePreview: 'def explore_concept(inputs):\n    return [item.strip().lower() for item in inputs if item]',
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
      focus: 'BCA (Artificial Intelligence) foundation applied to practical learning, intelligent workflows, and experiments.',
      codePreview: 'pipeline = ["preprocess", "feature_map", "inference", "evaluation"]',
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
      focus: 'Building responsive single-page applications, interactive 3D web experiences, and API-backed contact systems.',
      codePreview: 'const scene = await mountSpatialExperience({ responsive: true, reducedMotion });',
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
      focus: 'Structuring visual hierarchy, user journeys, interactive prototypes, and responsive layouts.',
      codePreview: 'layout: clamp(1rem, 4vw, 4.5rem) // mobile-first accessible grid',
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
      focus: 'Organizing structured tabular datasets, formula workflows, cleanup, and summary views.',
      codePreview: '=INDEX(DataRange, MATCH(LookupKey, KeysColumn, 0))',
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
      focus: 'Inspecting patterns, structuring metrics cleanly, and turning raw datasets into clear insights.',
      codePreview: 'SELECT category, COUNT(*) AS records FROM observations GROUP BY category;',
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
      focus: 'Explaining technical concepts, XR research notes, and product plans clearly across teams.',
      codePreview: 'brief -> research_synthesis -> interactive_demo -> clear_walkthrough',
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
      category: 'AR & 3D Virtual Try-On Experience',
      role: 'Complete Project Planning, Design and Development',
      environmentTag: 'PROJECT 01 // AR MIRROR & 3D SPATIAL INTERFACE',
      description:
        'An immersive AR and 3D virtual try-on experience combining augmented reality concepts, 3D exploration, and interactive web UI.',
      highlightsLabel: 'My Contribution',
      highlights: [
        'Complete project planning and product concept structure',
        'UI/UX design and responsive frontend web development',
        'AR experience, Unity and 3D integration exploration',
      ],
      tags: ['Augmented Reality', '3D Virtual Try-On', 'Web Development', 'UI/UX Design', 'Unity Exploration'],
      visual: '/assets/projects/glamify-mirror-me/mirror-placeholder.svg',
      visualCaption: 'Project 01 Visual Stage — Glamify Mirror Me.',
    },
    {
      id: 'ai-python-projects',
      number: '02',
      title: 'AI & PYTHON PROJECTS',
      category: 'Python Learning & Practical Experiments',
      role: 'Developer & Experimenter',
      environmentTag: 'PROJECT 02 // PYTHON LOGIC & AI EXPLORATION',
      description:
        'Python learning, practical programming experiments, and Artificial Intelligence projects focused on structured problem solving.',
      highlightsLabel: 'Focus Areas',
      highlights: [
        'Python fundamentals and practical coding experiments',
        'Artificial Intelligence concepts and applied exploration',
        'Public code repositories hosted on GitHub',
      ],
      tags: ['Python', 'Artificial Intelligence', 'Experiments', 'GitHub'],
      visual: '/assets/projects/ai-python/ai-python-placeholder.svg',
      visualCaption: 'Project 02 Visual Stage — AI & Python Experiments.',
      codeSnippet: `# Practical AI & Python Learning\nexperiments = [\n    "Python Logic & Automation",\n    "Artificial Intelligence Foundations",\n    "Data Exploration & Problem Solving",\n]\nfor exp in experiments:\n    print(f"Running -> {exp}")`,
      externalLink: {
        label: 'View GitHub Repositories',
        url: 'https://github.com/nikitayadav011',
      },
    },
    {
      id: 'xr-learning-research',
      number: '03',
      title: 'XR LEARNING RESEARCH',
      category: 'Plinkmind Internship // Immersive Education',
      role: 'XR Learning Content and Research Intern at Plinkmind',
      environmentTag: 'PROJECT 03 // XR SIMULATIONS & INTERACTIVE STEM',
      description:
        'Educational simulation concepts, XR learning content research, and interactive STEM learning exploration at Plinkmind.',
      highlightsLabel: 'Research Scope',
      highlights: [
        'XR learning content research and structured topic design',
        'Educational simulation concepts for interactive STEM learning',
        'Digital education workflows and immersive learning synthesis',
      ],
      tags: ['XR Learning Content', 'Interactive STEM', 'Educational Simulations', 'Plinkmind'],
      visual: '/assets/projects/plinkmind-xr/plinkmind-xr-placeholder.svg',
      visualCaption: 'Project 03 Visual Stage — Plinkmind XR Learning Research.',
    },
  ] satisfies ProjectItem[],

  journey: [
    {
      id: 'milestone-bca',
      period: '2025',
      label: 'BCA — Artificial Intelligence',
      institution: 'Parishkar College of Global Excellence',
      summary:
        'Completed Bachelor of Computer Applications in Artificial Intelligence, establishing core grounding in computing, Python, and AI.',
      realm: 'Academic Milestone',
    },
    {
      id: 'milestone-plinkmind',
      period: 'INTERN',
      label: 'XR Learning Content and Research Intern',
      institution: 'Plinkmind',
      summary:
        'Explored XR learning content research, educational simulation concepts, and interactive STEM learning at Plinkmind.',
      realm: 'Internship Experience',
    },
  ] satisfies TimelineMilestone[],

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
        handle: '@the_nikitadiaries1611',
        url: 'https://www.instagram.com/the_nikitadiaries1611/',
      },
    ],
    emailAddress: publicEmailEnv,
    mailtoHref: `mailto:${publicEmailEnv}?subject=${encodeURIComponent(
      'Portfolio Inquiry - Nikita Yadav'
    )}`,
    contactApiEndpoint: '/api/contact',
  },
};
