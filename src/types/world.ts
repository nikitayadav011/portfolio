export type ChapterId =
  | 'home'
  | 'about'
  | 'journey'
  | 'skills'
  | 'work'
  | 'beyond'
  | 'vision'
  | 'contact';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  navLabel: string;
  showInTopNav: boolean;
  title: string;
  subtitle: string;
  spatialCoord: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  label: string;
  institution?: string;
  summary: string;
  realm: string;
}

export interface SkillNode {
  id: string;
  number: string;
  name: string;
  levelLabel?: string;
  focus: string;
  orbitAngle: number;
  orbitRadius: number;
  elevation: number;
  connections: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  role: string;
  description: string;
  highlightsLabel: string;
  highlights: string[];
  tags: string[];
  visual: string;
  visualCaption: string;
  codeSnippet?: string;
  externalLink?: {
    label: string;
    url: string;
  };
}

export interface BeyondInterest {
  id: string;
  title: string;
  essence: string;
  reflection: string;
}

export interface PortraitSlot {
  enabled: boolean;
  src: string;
  alt: string;
  label: string;
}

export interface Model3DConfig {
  url: string | null;
  useDraco: boolean;
  dracoDecoderPath: string;
  targetSize: number;
}

export type InquiryType =
  | 'Job Opportunity'
  | 'Freelance Project'
  | 'Collaboration'
  | 'General Inquiry';

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  inquiryType: InquiryType;
  message: string;
  /** Hidden spam honeypot field — must stay empty */
  website?: string;
}
