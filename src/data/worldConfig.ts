import type {
  BeyondInterest,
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
 * Central configuration for THE WORLD OF NIKKSS.
 */
export const worldConfig = {
  brand: {
    worldName: 'THE WORLD OF NIKKSS',
    monogram: 'NIKKSS',
    heroIntro: 'Creative Thinker. Technology Enthusiast. Future Builder.',
    tagline: 'Curious Mind. Creative Soul. Limitless Dreams.',
    supportingStatement: 'Think. Create. Experiment. Build.',
    manifestoWords: ['THINK.', 'CREATE.', 'EXPERIMENT.', 'BUILD.'],
    hudLocationTag: 'JAIPUR, IN // 26.9124° N',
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
      title: 'Threshold',
      subtitle: '3D Digital Identity',
      spatialCoord: '01 // HOME',
    },
    {
      id: 'about',
      number: '02',
      navLabel: 'ABOUT',
      showInTopNav: true,
      title: 'Curious By Nature. Creative By Instinct.',
      subtitle: 'Profile & Foundations',
      spatialCoord: '02 // ABOUT',
    },
    {
      id: 'journey',
      number: '03',
      navLabel: 'JOURNEY',
      showInTopNav: true,
      title: 'Every Experience Shapes Who I Become.',
      subtitle: 'Academic & XR Path',
      spatialCoord: '03 // JOURNEY',
    },
    {
      id: 'skills',
      number: '04',
      navLabel: 'SKILLS',
      showInTopNav: true,
      title: 'Curiosity Turns Into Capability.',
      subtitle: 'Technical Index',
      spatialCoord: '04 // SKILLS',
    },
    {
      id: 'work',
      number: '05',
      navLabel: 'WORK',
      showInTopNav: true,
      title: 'Ideas Are Meant To Be Built.',
      subtitle: 'Selected Projects & Research',
      spatialCoord: '05 // WORK',
    },
    {
      id: 'beyond',
      number: '06',
      navLabel: 'MANIFESTO',
      showInTopNav: false,
      title: 'Think. Create. Experiment. Build.',
      subtitle: 'Creative DNA & Dance',
      spatialCoord: '06 // MANIFESTO',
    },
    {
      id: 'vision',
      number: '07',
      navLabel: 'VISION',
      showInTopNav: false,
      title: 'Dream Big. Create Fearlessly. Build Independently.',
      subtitle: 'Future Direction',
      spatialCoord: '07 // VISION',
    },
    {
      id: 'contact',
      number: '08',
      navLabel: 'CONTACT',
      showInTopNav: true,
      title: "Let's Build Something Meaningful.",
      subtitle: 'Hire Me // Direct Transmission',
      spatialCoord: '08 // CONTACT',
    },
  ] satisfies ChapterMeta[],

  profile: {
    displayName: 'Nikkss',
    fullName: 'Nikita Yadav',
    location: 'Jaipur, Rajasthan, India',
    education: 'BCA (Artificial Intelligence)',
    fullDegree: 'Bachelor of Computer Applications (Artificial Intelligence)',
    college: 'Parishkar College',
    graduationYear: '2025',
    summaryLine:
      'Nikita Yadav, a BCA Artificial Intelligence graduate interested in technology, creativity, AI and building meaningful digital experiences.',
    media: {
      primaryPortrait: {
        enabled: true,
        src: '/images/nikita-portrait.jpeg',
        alt: 'Nikita Yadav (Nikkss) navy blazer seated portrait',
        label: 'PORTRAIT_01 // NIKITA YADAV',
      } satisfies PortraitSlot,
      secondaryPortrait: {
        enabled: true,
        src: '/images/nikita-full.jpeg',
        alt: 'Nikita Yadav (Nikkss) standing office portrait',
        label: 'PORTRAIT_02 // EDITORIAL PROFILE',
      } satisfies PortraitSlot,
    },
    aboutParagraphs: [
      "I'm Nikita Yadav, a creative thinker, technology enthusiast, and ambitious learner who loves exploring ideas and transforming them into meaningful experiences.",
      'With a background in Artificial Intelligence, I enjoy experimenting with technology, discovering new possibilities, and bringing creative concepts to life.',
      'My interests go beyond technology. I find my expression through dance, creativity, design, and exploring new experiences.',
      'I believe in continuous learning, thinking differently, and creating something that makes a difference.',
    ],
  },

  journey: [
    {
      id: 'milestone-2025',
      period: '2025',
      label: 'BCA Artificial Intelligence',
      institution: 'Parishkar College — Jaipur',
      summary: 'Completed Bachelor of Computer Applications in Artificial Intelligence at Parishkar College.',
      realm: 'Academic Milestone',
    },
    {
      id: 'milestone-2026',
      period: '2026',
      label: 'XR Learning Content & Research Intern',
      institution: 'Plinkmind',
      summary:
        'Explored XR learning content, educational simulation research, and interactive STEM experiences through Plinkmind.',
      realm: 'Professional Exploration',
    },
    {
      id: 'milestone-ongoing',
      period: 'NOW',
      label: 'Ongoing AI, Python & Tech Learning',
      institution: 'Independent Exploration',
      summary:
        'Continuously building practical experience across Python, Artificial Intelligence, web development, AR/3D interfaces, and entrepreneurship.',
      realm: 'Continuous Evolution',
    },
  ] satisfies TimelineMilestone[],

  skills: [
    {
      id: 'python',
      number: '01',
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
      number: '02',
      name: 'Artificial Intelligence',
      focus: 'Academic grounding from BCA (AI) combined with practical curiosity and experimentation.',
      orbitAngle: 60,
      orbitRadius: 1.05,
      elevation: -0.15,
      connections: ['python', 'web'],
    },
    {
      id: 'web',
      number: '03',
      name: 'Web Development',
      focus: 'Crafting responsive, interactive interfaces and spatial web experiences.',
      orbitAngle: 120,
      orbitRadius: 0.96,
      elevation: 0.3,
      connections: ['uiux', 'ai'],
    },
    {
      id: 'uiux',
      number: '04',
      name: 'UI/UX & Design',
      focus: 'Designing clean visual flows, thoughtful editorial layouts, and intentional interactions.',
      orbitAngle: 180,
      orbitRadius: 1.08,
      elevation: -0.2,
      connections: ['web', 'communication'],
    },
    {
      id: 'data',
      number: '05',
      name: 'Excel & Data Analytics',
      focus: 'Organizing structured information, exploring patterns, and interpreting data clearly.',
      orbitAngle: 240,
      orbitRadius: 0.94,
      elevation: 0.18,
      connections: ['python', 'communication'],
    },
    {
      id: 'communication',
      number: '06',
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
      category: 'Immersive AR / 3D Virtual Try-On / Web',
      role: 'Project Planning, UI/UX Design & Frontend Development',
      description:
        'An immersive virtual try-on experience exploring the intersection of fashion, augmented reality, 3D technology, and interactive web interfaces.',
      highlightsLabel: 'Involvement',
      highlights: [
        'Complete project planning & concept development',
        'UI/UX interface design & responsive web development',
        'AR experience, Unity & 3D integration exploration',
      ],
      tags: ['Augmented Reality', 'Virtual Try-On', 'Web Development', 'UI/UX Design', 'Unity & 3D'],
      visual: '/assets/projects/glamify-mirror-me/mirror-placeholder.svg',
      visualCaption: 'Concept stage visual — original project screenshots can be dropped into public/assets/projects/glamify-mirror-me/.',
    },
    {
      id: 'ai-python-projects',
      number: '02',
      title: 'AI & PYTHON PROJECTS',
      category: 'Artificial Intelligence / Programming',
      role: 'Developer & Experimentation',
      description:
        'An evolving collection of experiments and practical projects exploring Python programming, Artificial Intelligence concepts, and technology-driven problem solving.',
      highlightsLabel: 'Exploration Tracks',
      highlights: [
        'Python programming experiments & logic building',
        'Artificial Intelligence learning projects',
        'Code repositories documented on GitHub',
      ],
      tags: ['Python', 'Artificial Intelligence', 'Problem Solving', 'GitHub'],
      visual: '/assets/projects/ai-python/ai-python-placeholder.svg',
      visualCaption: 'Technical graph stage — live code and experiments tracked on GitHub.',
      codeSnippet: `# Exploring Python & AI Foundations\ntracks = [\n    "Python Logic & Automation",\n    "Artificial Intelligence Concepts",\n    "Problem-Solving Experiments",\n]\nfor track in tracks:\n    print(f"Building -> {track}")`,
      externalLink: {
        label: 'View GitHub Repositories',
        url: 'https://github.com/nikitayadav011',
      },
    },
    {
      id: 'xr-learning-research',
      number: '03',
      title: 'XR LEARNING RESEARCH',
      category: 'Immersive Education / Plinkmind Internship',
      role: 'XR Learning Content & Research Intern — Plinkmind',
      description:
        'Exploring immersive education through structured research, educational simulation concepts, and interactive STEM learning experiences at Plinkmind.',
      highlightsLabel: 'Research Focus',
      highlights: [
        'XR learning content research & instructional design',
        'Educational simulation & interactive STEM concepts',
        'Digital education & immersive learning exploration',
      ],
      tags: ['XR Research', 'Interactive STEM', 'Educational Simulations', 'Plinkmind'],
      visual: '/assets/projects/plinkmind-xr/plinkmind-xr-placeholder.svg',
      visualCaption: 'Spatial STEM concept stage — Plinkmind XR internship research.',
    },
  ] satisfies ProjectItem[],

  beyond: {
    interests: [
      {
        id: 'dance',
        title: 'Dance',
        essence: 'Movement & Rhythm',
        reflection:
          'Rhythm shapes how I feel timing, spatial presence, and flow — both on stage and in motion design.',
      },
      {
        id: 'creativity',
        title: 'Creativity',
        essence: 'Visual Storytelling',
        reflection:
          'Blending visual aesthetics, editorial composition, and imagination to turn ideas into tangible form.',
      },
      {
        id: 'technology',
        title: 'Technology',
        essence: 'Curiosity in Motion',
        reflection:
          'Experimenting with AI, Python, 3D, and XR to see what human experiences emerging tools can unlock.',
      },
      {
        id: 'learning',
        title: 'Continuous Learning',
        essence: 'Discipline & Growth',
        reflection:
          'Asking sharp questions, experimenting fearlessly, and expanding capability one iteration at a time.',
      },
    ] satisfies BeyondInterest[],
    galleryVisuals: [
      {
        id: 'beyond-dance',
        image: '/assets/beyond/dance-rhythm-placeholder.svg',
        label: 'Movement // Dance',
        note: 'Photo slot: public/assets/beyond/',
      },
      {
        id: 'beyond-creative',
        image: '/assets/beyond/creative-expression-placeholder.svg',
        label: 'Experimentation // Craft',
        note: 'Photo slot: public/assets/beyond/',
      },
    ],
  },

  vision: {
    shortTermTitle: 'Short-Term Horizons',
    shortTermGoals: [
      'Improve technical and creative skills',
      'Build meaningful real-world projects',
      'Gain professional industry experience',
      'Deepen confidence in AI and emerging technology',
    ],
    longTermTitle: 'Long-Term Ambition',
    longTermGoals: [
      'Build innovative digital products',
      'Become an independent entrepreneur',
      'Create solutions that make a real difference',
      'Establish a distinct creative-technical identity',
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
    emailAddress: publicEmailEnv,
    mailtoHref: `mailto:${publicEmailEnv}?subject=${encodeURIComponent(
      'Portfolio Inquiry - Nikita Yadav'
    )}`,
    contactApiEndpoint: '/api/contact',
    closingMessage: [
      'Thanks for exploring my world.',
      "The journey doesn't end here — it's only getting started.",
    ],
  },
};
