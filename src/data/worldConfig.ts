import type {
  BeyondInterest,
  ChapterMeta,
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

/**
 * Central configuration for THE WORLD OF NIKKSS.
 * Update modular portraits, custom GLB 3D model path, project assets, or contact links here.
 */
export const worldConfig = {
  brand: {
    worldName: 'THE WORLD OF NIKKSS',
    monogram: 'NIKKSS',
    tagline: 'Curious Mind. Creative Soul. Limitless Dreams.',
    supportingStatement: 'Think. Create. Experiment. Build.',
    identityStatement: 'Not just a portfolio. A world of ideas, creativity and possibilities.',
    introLine:
      'Welcome to my world — a space where technology, creativity and imagination come together.',
    hudLocationTag: '26.9124° N // 75.7873° E · JPR',
  },

  /**
   * Custom GLB / GLTF 3D Model Configuration.
   * Drop your .glb file into `public/models/` and set `url: '/models/your-model.glb'`.
   * Leave `url: null` to display the kinetic abstract titanium & acid-yellow sculpture.
   */
  model3D: {
    url: '/models/nikita-avatar.glb',
    useDraco: false,
    dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
    targetSize: 2.35,
  } satisfies Model3DConfig,

  chapters: [
    {
      id: 'home',
      number: '01',
      navLabel: 'Home',
      title: 'Enter My World',
      subtitle: 'Threshold // System Boot',
      spatialCoord: 'SEC.01 // THRESHOLD',
      cameraIndex: 0,
    },
    {
      id: 'about',
      number: '02',
      navLabel: 'About',
      title: "Behind The Ideas, There's Me.",
      subtitle: 'Identity & Foundations',
      spatialCoord: 'SEC.02 // IDENTITY',
      cameraIndex: 1,
    },
    {
      id: 'journey',
      number: '03',
      navLabel: 'Journey',
      title: 'Every Experience Shapes Who I Become.',
      subtitle: 'Chronological Trajectory',
      spatialCoord: 'SEC.03 // TIMELINE',
      cameraIndex: 2,
    },
    {
      id: 'skills',
      number: '04',
      navLabel: 'Skills',
      title: 'Curiosity Turns Into Capability.',
      subtitle: 'Technical Matrix',
      spatialCoord: 'SEC.04 // TELEMETRY',
      cameraIndex: 3,
    },
    {
      id: 'projects',
      number: '05',
      navLabel: 'Projects',
      title: 'Ideas Are Meant To Be Built.',
      subtitle: 'Archive & Creations',
      spatialCoord: 'SEC.05 // ARCHIVE',
      cameraIndex: 4,
    },
    {
      id: 'beyond',
      number: '06',
      navLabel: 'Beyond',
      title: "There's More To Me Than Technology.",
      subtitle: 'Movement & Expression',
      spatialCoord: 'SEC.06 // KINETIC',
      cameraIndex: 5,
    },
    {
      id: 'vision',
      number: '07',
      navLabel: 'Vision',
      title: 'Dream Big. Create Fearlessly. Build Independently.',
      subtitle: 'Future Horizon',
      spatialCoord: 'SEC.07 // HORIZON',
      cameraIndex: 6,
    },
    {
      id: 'contact',
      number: '08',
      navLabel: 'Contact',
      title: 'Every Great Connection Starts Somewhere.',
      subtitle: 'Direct Transmission',
      spatialCoord: 'SEC.08 // UPLINK',
      cameraIndex: 7,
    },
  ] satisfies ChapterMeta[],

  profile: {
    displayName: 'Nikkss',
    fullName: 'Nikita Yadav',
    location: 'Jaipur, Rajasthan, India',
    education: 'Bachelor of Computer Applications (Artificial Intelligence)',
    college: 'Parishkar College',
    graduationYear: '2025',
    /**
     * Modular Personal Photographs:
     * Toggle `enabled: false` or swap `src` at any time without breaking layouts.
     */
    media: {
      primaryPortrait: {
        enabled: true,
        src: '/images/nikita-portrait.jpeg',
        alt: 'Nikita Yadav (Nikkss) seated office portrait in navy blazer',
        label: 'PRIMARY // NIKITA YADAV',
      } satisfies PortraitSlot,
      secondaryPortrait: {
        enabled: true,
        src: '/images/nikita-full.jpeg',
        alt: 'Nikita Yadav (Nikkss) standing office portrait in cream shirt',
        label: 'EDITORIAL // FULL PORTRAIT',
      } satisfies PortraitSlot,
    },
    aboutParagraphs: [
      "I'm Nikita Yadav, a creative thinker, technology enthusiast, and ambitious learner who loves exploring ideas and transforming them into meaningful experiences.",
      'With a background in Artificial Intelligence, I enjoy experimenting with technology, discovering new possibilities, and bringing creative concepts to life.',
      'My interests go beyond technology. I find my expression through dance, creativity, design, and exploring new experiences.',
      'I believe in continuous learning, thinking differently, and creating something that makes a difference.',
      "I'm not just building projects; I'm building my own journey, one idea at a time.",
    ],
  },

  journey: [
    {
      id: 'milestone-2025',
      period: '2025',
      label: 'Academic Milestone',
      summary: 'Completed BCA in Artificial Intelligence from Parishkar College.',
      realm: 'Foundation in AI & Computing',
    },
    {
      id: 'milestone-2026',
      period: '2026',
      label: 'Professional Exploration',
      summary:
        'Explored XR learning content, research and immersive educational experiences through Plinkmind.',
      realm: 'Immersive XR & Educational Research',
    },
    {
      id: 'milestone-ongoing',
      period: 'ONGOING',
      label: 'Learning & Building',
      summary:
        'Exploring Python, AI, web development, AR/3D technologies and entrepreneurship.',
      realm: 'Independent Creation & Future Venture',
    },
  ] satisfies TimelineMilestone[],

  skills: [
    {
      id: 'python',
      name: 'Python',
      levelLabel: 'Beginner to Intermediate',
      focus: 'Core programming logic, problem-solving scripts, and AI learning foundations.',
      orbitAngle: 0,
      orbitRadius: 1,
      elevation: 0.25,
      connections: ['ai', 'data'],
    },
    {
      id: 'ai',
      name: 'Artificial Intelligence',
      focus: 'Academic grounding from BCA (AI) combined with practical curiosity and experimentation.',
      orbitAngle: 60,
      orbitRadius: 1.05,
      elevation: -0.15,
      connections: ['python', 'web'],
    },
    {
      id: 'web',
      name: 'Web Development',
      focus: 'Crafting responsive, interactive interfaces and spatial web experiences.',
      orbitAngle: 120,
      orbitRadius: 0.96,
      elevation: 0.3,
      connections: ['uiux', 'ai'],
    },
    {
      id: 'uiux',
      name: 'UI/UX Design',
      focus: 'Designing clean visual flows, thoughtful layouts, and intentional digital interactions.',
      orbitAngle: 180,
      orbitRadius: 1.08,
      elevation: -0.2,
      connections: ['web', 'communication'],
    },
    {
      id: 'data',
      name: 'Excel & Data Analytics',
      focus: 'Organizing structured information, exploring patterns, and interpreting data clearly.',
      orbitAngle: 240,
      orbitRadius: 0.94,
      elevation: 0.18,
      connections: ['python', 'communication'],
    },
    {
      id: 'communication',
      name: 'Communication & Presentation',
      focus: 'Articulating concepts, research findings, and creative direction with clarity.',
      orbitAngle: 300,
      orbitRadius: 1.02,
      elevation: -0.22,
      connections: ['uiux', 'data'],
    },
  ] satisfies SkillNode[],

  projects: [
    {
      id: 'glamify-mirror-me',
      number: '01',
      title: 'GLAMIFY MIRROR ME',
      category: 'Immersive AR / Virtual Try-On / Web Development',
      description:
        'An immersive virtual try-on experience that explores the intersection of fashion, augmented reality, 3D technology and interactive web experiences.',
      highlightsLabel: 'My Involvement',
      highlights: [
        'Complete project planning',
        'Concept development',
        'UI/UX design',
        'Frontend development',
        'AR experience exploration',
        'Unity and 3D integration exploration',
        'Responsive web experience development',
      ],
      tags: [
        'Augmented Reality',
        'Virtual Try-On',
        'Web Development',
        'UI/UX Design',
        'Unity & 3D Exploration',
      ],
      placeholderImage: '/assets/projects/glamify-mirror-me/mirror-placeholder.svg',
      placeholderCaption: 'Placeholder stage — ready for Glamify Mirror Me screenshots & demo video.',
      previewModes: [
        {
          id: 'stage',
          label: 'Visual Stage',
          caption: 'Interactive virtual mirror framing concept — swap with real screenshots or MP4 video.',
          type: 'visual',
        },
        {
          id: 'architecture',
          label: 'Concept & Flow',
          caption: 'End-to-end creative and technical exploration across concept, UI/UX, and AR/3D.',
          type: 'architecture',
          pillars: [
            'Project Planning & Creative Direction',
            'UI/UX Interface & Try-On Journey',
            'Responsive Web Frontend Foundation',
            'AR, Unity & 3D Integration Exploration',
          ],
        },
      ],
      externalLink: {
        label: 'Live Preview (Configure URL)',
        url: '#configure-glamify-live-url',
        isPlaceholder: true,
      },
    },
    {
      id: 'ai-python-projects',
      number: '02',
      title: 'AI & PYTHON PROJECTS',
      category: 'Artificial Intelligence / Programming',
      description:
        'An evolving collection of experiments and practical projects through which I explore Python programming, artificial intelligence and technology-driven problem solving.',
      highlightsLabel: 'Exploration Tracks',
      highlights: [
        'Python experiments',
        'AI learning projects',
        'Coding demonstrations',
        'Project screenshots (slot ready)',
        'GitHub repository showcase',
      ],
      tags: ['Python (Beginner–Intermediate)', 'Artificial Intelligence', 'Problem Solving', 'GitHub'],
      placeholderImage: '/assets/projects/ai-python/ai-python-placeholder.svg',
      placeholderCaption: 'Placeholder visual — add project screenshots as experiments are published.',
      previewModes: [
        {
          id: 'stage',
          label: 'Visual Stage',
          caption: 'Conceptual AI & Python exploration node graph — ready for project screenshots.',
          type: 'visual',
        },
        {
          id: 'code',
          label: 'Coding Focus',
          caption: 'Structured learning philosophy across Python fundamentals and AI exploration.',
          type: 'code',
          codeSnippet: `# Learning & Experimentation Mindset\nfocus_areas = [\n    "Python Fundamentals & Logic",\n    "Artificial Intelligence Concepts",\n    "Technology-Driven Problem Solving",\n]\n\nfor topic in focus_areas:\n    print(f"Exploring -> {topic}")`,
        },
      ],
      externalLink: {
        label: 'Explore GitHub Profile',
        url: 'https://github.com/nikitayadav011',
        isPlaceholder: false,
      },
    },
    {
      id: 'plinkmind-internship',
      number: '03',
      title: 'PLINKMIND INTERNSHIP',
      category: 'Immersive Education / XR Research',
      role: 'XR Learning Content and Research Intern',
      description:
        'Exploring immersive education through research, educational content development and interactive XR learning experiences.',
      highlightsLabel: 'Focus Areas',
      highlights: [
        'XR learning content research',
        'Educational simulation concepts',
        'Interactive STEM learning',
        'Digital education',
        'Immersive learning experiences',
      ],
      tags: ['XR Learning Content', 'Research', 'Interactive STEM', 'Digital Education'],
      placeholderImage: '/assets/projects/plinkmind-xr/plinkmind-xr-placeholder.svg',
      placeholderCaption:
        'Placeholder visual — reserved for approved XR documentation or visual captures.',
      previewModes: [
        {
          id: 'stage',
          label: 'Visual Stage',
          caption: 'Spatial STEM learning orbit concept — reserved for future approved visuals.',
          type: 'visual',
        },
        {
          id: 'architecture',
          label: 'Research Pillars',
          caption: 'Core exploration themes during the Plinkmind internship.',
          type: 'architecture',
          pillars: [
            'XR Learning Content Research',
            'Educational Simulation Concepts',
            'Interactive STEM Learning Design',
            'Immersive Digital Education Experiences',
          ],
        },
      ],
    },
  ] satisfies ProjectItem[],

  beyond: {
    interests: [
      {
        id: 'dance',
        title: 'Dance',
        essence: 'Movement as language',
        reflection:
          'Rhythm shapes how I feel timing, spatial presence, and flow — both on stage and in digital motion.',
      },
      {
        id: 'creativity',
        title: 'Creativity',
        essence: 'Seeing patterns differently',
        reflection:
          'Blending visual aesthetics, storytelling, and imagination to turn abstract thoughts into form.',
      },
      {
        id: 'technology',
        title: 'Technology',
        essence: 'Curiosity in action',
        reflection:
          'Exploring how emerging tools — from AI to 3D and XR — can unlock expressive human experiences.',
      },
      {
        id: 'learning',
        title: 'Learning New Things',
        essence: 'Continuous evolution',
        reflection:
          'Staying open, asking better questions, and embracing the discipline of growing every day.',
      },
      {
        id: 'exploring-ideas',
        title: 'Exploring Ideas',
        essence: 'What could exist next',
        reflection:
          'Connecting dots across disciplines before they look obvious — one curious spark at a time.',
      },
    ] satisfies BeyondInterest[],
    galleryPlaceholders: [
      {
        id: 'beyond-dance',
        image: '/assets/beyond/dance-rhythm-placeholder.svg',
        label: 'Expression & Movement',
        note: 'Photo slot: add original dance or movement photography in public/assets/beyond/',
      },
      {
        id: 'beyond-creative',
        image: '/assets/beyond/creative-expression-placeholder.svg',
        label: 'Curiosity & Aesthetics',
        note: 'Photo slot: add original creative lifestyle photography in public/assets/beyond/',
      },
    ],
  },

  vision: {
    shortTermTitle: 'Short-Term Horizons',
    shortTermGoals: [
      'Improve technical and creative skills',
      'Build meaningful real-world projects',
      'Gain professional experience',
      'Become more confident in AI and technology',
    ],
    longTermTitle: 'Long-Term Vision',
    longTermGoals: [
      'Build innovative products',
      'Become an independent entrepreneur',
      'Create meaningful solutions',
      'Establish a strong professional identity',
    ],
  },

  connect: {
    socials: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'nikitayadav01611',
        url: 'https://www.linkedin.com/in/nikitayadav01611/',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'nikitayadav011',
        url: 'https://github.com/nikitayadav011',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@the_nikitadiaries',
        url: 'https://www.instagram.com/the_nikitadiaries/',
      },
    ],
    /**
     * Public contact email comes from VITE_PUBLIC_CONTACT_EMAIL in `.env` so no address is fabricated.
     */
    emailAddress: publicEmailEnv,
    mailtoHref: `mailto:${publicEmailEnv}?subject=${encodeURIComponent(
      'Portfolio Inquiry - Nikita Yadav'
    )}`,
    emailPlaceholder: 'nydostt@gmail.com',
    contactApiEndpoint: '/api/contact',
    closingMessage: [
      'Thanks for exploring my world.',
      "The journey doesn't end here.",
      "It's only getting started.",
    ],
  },
};
