export type ChapterId =
  | 'home'
  | 'about'
  | 'journey'
  | 'skills'
  | 'projects'
  | 'beyond'
  | 'vision'
  | 'contact';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  navLabel: string;
  title: string;
  subtitle: string;
  spatialCoord: string;
  cameraIndex: number;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  label: string;
  summary: string;
  realm: string;
}

export interface SkillNode {
  id: string;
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
  role?: string;
  description: string;
  highlightsLabel: string;
  highlights: string[];
  tags: string[];
  placeholderImage: string;
  placeholderCaption: string;
  previewModes: {
    id: string;
    label: string;
    caption: string;
    type: 'visual' | 'architecture' | 'code';
    codeSnippet?: string;
    pillars?: string[];
  }[];
  externalLink?: {
    label: string;
    url: string;
    isPlaceholder?: boolean;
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
  /** Path to custom .glb / .gltf file inside public/models/, or null for abstract placeholder sculpture */
  url: string | null;
  useDraco: boolean;
  dracoDecoderPath: string;
  targetSize: number;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Hidden spam honeypot field — must stay empty */
  website?: string;
}
