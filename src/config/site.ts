/**
 * ============================================================
 *  CENTRALIZED PERSONAL CONFIGURATION
 *  ------------------------------------------------------------
 *  Single source of truth for every piece of personal content.
 *  Add links / photographs here and the whole site updates —
 *  no section redesign required.
 *
 *  RULES:
 *   - Leave a value as '' (empty string) to HIDE it everywhere.
 *     Placeholders are never rendered to visitors.
 *   - Image fields accept any path under /public (e.g. '/photos/me.jpg').
 *     When empty, a premium generated fallback is used instead of a
 *     broken image.
 * ============================================================
 */

export type ProjectStatus = 'live' | 'prototype' | 'experimental' | 'concept'

export interface SocialLink {
  id: string
  label: string
  url: string
  handle?: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  category: string
  status: ProjectStatus
  featured: boolean
  summary: string
  description: string
  highlights: string[]
  tech: string[]
  /** Real, verified screenshots. Empty array => device shows a designed fallback UI */
  gallery: string[]
  accent: 'ice' | 'gold' | 'platinum'
  links: ProjectLink[]
}

export interface GalleryItem {
  id: string
  src: string
  caption: string
  meta?: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  year?: string
}

export interface TimelineEntry {
  id: string
  label: string
  title: string
  description: string
  /** No fabricated dates — only shown when a real ISO date is supplied */
  date?: string
  icon: string
}

export const site = {
  name: 'Abhishek Jha',
  shortName: 'Abhishek',
  monogram: { letter1: 'A', letter2: 'J' },
  location: 'Patna, Bihar, India',
  education: 'B.Tech Computer Science & Engineering — Amity University Patna',
  primaryHeadline: "I Don't Just Build Websites. I Build Experiences.",
  secondaryHeadline: 'Designing the future. Building solutions. Connecting communities.',
  brandStatement:
    "I'm Abhishek, a Computer Science undergraduate passionate about building digital products, designing meaningful experiences, exploring AI and cloud technologies, and creating opportunities through technology and communities.",
  statusLine: 'Open to meaningful collaborations.',
  identities: [
    'Creative Developer',
    'UI/UX Designer',
    'AI & Cloud Enthusiast',
    'Digital Entrepreneur',
    'Product Builder',
    'Technology Community Leader',
    'Campus Ambassador',
    'Technical Event Organizer',
  ],
  /** Animated professional titles used in the hero */
  animatedTitles: [
    'CREATIVE DEVELOPER',
    'UI/UX DESIGNER',
    'AI & CLOUD ENTHUSIAST',
    'DIGITAL ENTREPRENEUR',
    'COMMUNITY BUILDER',
  ],
  /** Real photograph of Abhishek. Empty => designed monogram fallback (never a broken image). */
  portrait: '',
  portraitAlt: 'Portrait of Abhishek Jha',
  contact: {
    email: '',
    phone: '',
    location: 'Patna, Bihar, India',
    /** Used as the fallback mailto when no backend is configured */
    preferredContactMethod: 'email' as 'email' | 'phone' | 'none',
  },
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/abhishekjhax63', handle: '@abhishekjhax63' },
    { id: 'linkedin', label: 'LinkedIn', url: '', handle: '' },
    { id: 'instagram', label: 'Instagram', url: '', handle: '' },
    { id: 'email', label: 'Email', url: '', handle: '' },
  ] as SocialLink[],
  seo: {
    siteUrl: 'https://abhishekjha.dev',
    ogImage: '/og-cover.svg',
  },
} as const

/* ============================================================
 *  PROJECTS
 * ============================================================ */
export const projects: Project[] = [
  {
    id: 'aws-builder-group',
    title: 'AWS Builder Group',
    subtitle: 'Amity Patna',
    category: 'Community Platform / Web Development',
    status: 'live',
    featured: true,
    summary:
      'A digital platform designed to strengthen student technology communities, technical events, member engagement, and institutional networking.',
    description:
      'A digital platform designed to strengthen student technology communities, technical events, member engagement, and institutional networking. Built to grow participation and make community operations effortless.',
    highlights: [
      'Community website',
      'Event management',
      'Member engagement',
      'Event galleries',
      'Sponsorship applications',
      'AWS Builder Center integration',
      'Responsive design',
    ],
    tech: ['React', 'Responsive UI', 'Community Platform', 'Event System'],
    gallery: [],
    accent: 'ice',
    links: [
      // Add the live URL / repo here when available — hidden automatically while empty.
      { label: 'Live Website', url: '' },
      { label: 'GitHub', url: '' },
    ],
  },
  {
    id: 'formshala',
    title: 'Formshala',
    subtitle: '',
    category: 'Digital Product / Entrepreneurship',
    status: 'live',
    featured: true,
    summary:
      'A multi-utility digital platform designed to simplify everyday documentation, image processing, and online productivity tasks.',
    description:
      'A multi-utility digital platform designed to simplify everyday documentation, image processing, and online productivity tasks. Mobile-first tools that remove friction from routine paperwork.',
    highlights: [
      'Passport-size photo maker',
      'Marriage biodata maker',
      'Wedding invitation card maker',
      'Joint photo maker',
      'Documentation utilities',
      'Mobile-friendly tools',
    ],
    tech: ['Web App', 'Image Processing', 'Document Tools', 'Mobile-first'],
    gallery: [],
    accent: 'gold',
    links: [
      { label: 'Live Website', url: 'https://formshala.in' },
      { label: 'GitHub', url: 'https://github.com/abhishekjhax63/formshala.git' },
    ],
  },
  {
    id: 'krishak',
    title: 'Krishak',
    subtitle: 'AgriTech Prototype',
    category: 'AI / AgriTech / Social Impact',
    status: 'prototype',
    featured: true,
    summary:
      'An agriculture-focused technology prototype designed to help farmers access agricultural information, field insights, disaster risk information, and digital assistance.',
    description:
      'An agriculture-focused technology prototype designed to help farmers access agricultural information, field insights, disaster risk information, and digital assistance. Functionality is clearly labelled as prototype.',
    highlights: [
      'Agricultural mapping',
      'Khata and Khesra-based land identification',
      'Flood risk visualization',
      'Weather information',
      'Mandi prices',
      'AI agricultural assistance',
      'Hindi and English accessibility',
    ],
    tech: ['AI', 'Mapping', 'Localization', 'Prototype'],
    gallery: [],
    accent: 'ice',
    links: [
      { label: 'Project Link', url: '' },
    ],
  },
]

/* ============================================================
 *  INNOVATION LAB — clearly labelled by maturity
 * ============================================================ */
export const labProjects: Project[] = [
  {
    id: 'sentinelx',
    title: 'SentinelX',
    category: 'Security / Mobile',
    status: 'concept',
    featured: false,
    summary: 'Smartphone anti-theft concept.',
    description: 'A smartphone anti-theft concept exploring intelligent device recovery and protection flows.',
    highlights: ['Anti-theft detection concepts', 'Recovery flow', 'Device protection'],
    tech: ['Concept'],
    gallery: [],
    accent: 'platinum',
    links: [],
  },
  {
    id: 'visioncount',
    title: 'VisionCount AI',
    category: 'Computer Vision',
    status: 'experimental',
    featured: false,
    summary: 'Computer vision people counting.',
    description: 'A computer-vision experiment for counting people using visual input.',
    highlights: ['Vision pipeline', 'Counting logic', 'Experimental model'],
    tech: ['Computer Vision'],
    gallery: [],
    accent: 'ice',
    links: [],
  },
  {
    id: 'life-guard',
    title: 'Life Guard',
    category: 'Health / Safety',
    status: 'concept',
    featured: false,
    summary: 'Accident detection and emergency response concept.',
    description: 'An accident detection and emergency response concept focused on faster help during critical moments.',
    highlights: ['Accident detection concept', 'Emergency response', 'Alerting flow'],
    tech: ['Concept'],
    gallery: [],
    accent: 'gold',
    links: [],
  },
  {
    id: 'e-purohit',
    title: 'E-Purohit',
    category: 'Platform / Services',
    status: 'concept',
    featured: false,
    summary: 'Digital religious services platform concept.',
    description: 'A digital religious services platform concept connecting users with traditional service providers.',
    highlights: ['Service discovery', 'Booking concept', 'Trust layer'],
    tech: ['Platform Concept'],
    gallery: [],
    accent: 'platinum',
    links: [],
  },
  {
    id: 'clipora',
    title: 'Clipora',
    category: 'Creator Economy',
    status: 'concept',
    featured: false,
    summary: 'Creator marketplace concept.',
    description: 'A creator marketplace concept for connecting creators with opportunities and buyers.',
    highlights: ['Marketplace concept', 'Creator profiles', 'Discovery'],
    tech: ['Platform Concept'],
    gallery: [],
    accent: 'ice',
    links: [],
  },
  {
    id: 'medipal',
    title: 'MEDIPAL',
    category: 'Healthcare',
    status: 'concept',
    featured: false,
    summary: 'Healthcare and blood donation platform concept.',
    description: 'A healthcare and blood donation platform concept designed to connect donors and recipients.',
    highlights: ['Blood donation concept', 'Healthcare access', 'Matching logic'],
    tech: ['Platform Concept'],
    gallery: [],
    accent: 'gold',
    links: [],
  },
]

/* ============================================================
 *  LEADERSHIP
 * ============================================================ */
export const leadership = {
  heading: 'Beyond Code. Beyond Classrooms.',
  intro:
    'Technology is a team sport. Alongside building, I organise, connect and grow the communities around it.',
  roles: [
    {
      id: 'aws-community',
      title: 'AWS Student Community',
      role: 'Community Contributor',
      description:
        'Supporting a student technology community around cloud learning, events and member engagement.',
    },
    {
      id: 'fireblaze',
      title: 'FireBlaze Campus Ambassador Program',
      role: 'Campus Ambassador',
      description:
        'Representing the program on campus, driving awareness and connecting students with opportunities.',
    },
    {
      id: 'quad-ai',
      title: 'Quad AI Campus Ambassador',
      role: 'Campus Ambassador',
      description: 'Engaging campus peers around AI initiatives and community activities.',
    },
    {
      id: 'events',
      title: 'Technical Event Organization',
      role: 'Organizer',
      description:
        'Planning and running technical events, hackathons and student community development initiatives.',
    },
    {
      id: 'network',
      title: 'Institutional Networking',
      role: 'Connector',
      description: 'Building bridges between students, organisations and collaborative projects.',
    },
  ],
  /** Verified highlight — the AWS-related event with 130+ attendees */
  highlight: {
    label: 'AWS Community Event',
    metric: '130+',
    metricLabel: 'attendees',
    description: 'Organised and hosted an AWS-related student event with 130+ attendees.',
  },
}

/** Real event photographs. Empty => designed gallery placeholders are hidden, section still renders elegantly. */
export const eventGallery: GalleryItem[] = []

export const certificates: Certificate[] = []

/* ============================================================
 *  CEO VALUE SECTION — "How I Create Value"
 * ============================================================ */
export const valuePillars = [
  {
    id: 'build',
    key: 'BUILD',
    title: 'Build',
    description: 'Develop functional digital products and practical technology solutions.',
    icon: 'Hammer',
    accent: 'ice' as const,
  },
  {
    id: 'design',
    key: 'DESIGN',
    title: 'Design',
    description: 'Create intuitive, premium, user-focused digital experiences.',
    icon: 'PenTool',
    accent: 'gold' as const,
  },
  {
    id: 'grow',
    key: 'GROW',
    title: 'Grow',
    description: 'Explore digital marketing, product adoption, and community-led growth.',
    icon: 'TrendingUp',
    accent: 'platinum' as const,
  },
  {
    id: 'lead',
    key: 'LEAD',
    title: 'Lead',
    description:
      'Organize technical initiatives, connect student communities, and support collaborative projects.',
    icon: 'Users',
    accent: 'ice' as const,
  },
]

export const valueStatement =
  'I believe technology becomes valuable when it solves real problems, reaches the right people, and creates measurable impact.'

/* ============================================================
 *  JOURNEY (no fabricated dates)
 * ============================================================ */
export const journey: TimelineEntry[] = [
  {
    id: 'cs',
    label: 'Chapter 01',
    title: 'Computer Science Education',
    description: 'Beginning a B.Tech in Computer Science & Engineering at Amity University Patna.',
    icon: 'GraduationCap',
  },
  {
    id: 'web',
    label: 'Chapter 02',
    title: 'Exploring Web Development',
    description: 'Learning to build for the web and shipping real interfaces.',
    icon: 'Code2',
  },
  {
    id: 'uiux',
    label: 'Chapter 03',
    title: 'UI/UX Design Journey',
    description: 'Moving from making things work to making things feel right.',
    icon: 'PenTool',
  },
  {
    id: 'formshala',
    label: 'Chapter 04',
    title: 'Building Formshala',
    description: 'Launching a multi-utility digital platform used for everyday documentation.',
    icon: 'Rocket',
  },
  {
    id: 'ai-cloud',
    label: 'Chapter 05',
    title: 'Exploring AI & Cloud',
    description: 'Diving into AI and cloud technologies to build smarter, scalable products.',
    icon: 'Cloud',
  },
  {
    id: 'prototypes',
    label: 'Chapter 06',
    title: 'Developing Prototypes',
    description: 'Prototyping ideas that address real, local problems.',
    icon: 'FlaskConical',
  },
  {
    id: 'hackathons',
    label: 'Chapter 07',
    title: 'Hackathon Participation',
    description: 'Building under pressure, learning fast, collaborating deeply.',
    icon: 'Swords',
  },
  {
    id: 'community',
    label: 'Chapter 08',
    title: 'Technical Community Involvement',
    description: 'Growing student technology communities and connecting builders.',
    icon: 'Users',
  },
  {
    id: 'events',
    label: 'Chapter 09',
    title: 'Event Organization',
    description: 'Organising technical events and initiatives with measurable participation.',
    icon: 'CalendarCheck',
  },
]

/* ============================================================
 *  CREATIVE MEDIA
 * ============================================================ */
export const mediaExperiences = [
  { id: 'doc', title: 'Documentary-style Content Creation', description: 'Research-led storytelling that respects the subject.' },
  { id: 'short', title: 'Short-form Video Editing', description: 'Pacing, rhythm and retention for modern platforms.' },
  { id: 'story', title: 'Digital Storytelling', description: 'Turning ideas into narratives people remember.' },
  { id: 'growth', title: 'Social Media Growth', description: 'Audience-first content strategy.' },
  { id: 'marketing', title: 'Creative Marketing', description: 'Campaigns that feel designed, not advertised.' },
]

/** Verified creator projects only. Empty => hidden. */
export const mediaProjects: GalleryItem[] = []

/* ============================================================
 *  CONTACT COLLABORATION OPTIONS
 * ============================================================ */
export const collaborationOptions = [
  'Product Development',
  'UI/UX Design',
  'Technical Collaborations',
  'Event Partnerships',
  'Community Initiatives',
  'Internship Opportunities',
  'Entrepreneurial Projects',
]

/* ============================================================
 *  HELPERS
 * ============================================================ */
/** True when a real value (not empty / not a placeholder) exists. */
export function has(value?: string | null): value is string {
  if (!value) return false
  const v = value.trim()
  if (!v) return false
  return !/^\[.*\]$/.test(v)
}

/** Filter social links down to ones that are actually available. */
export const availableSocials = site.socials.filter((s) => has(s.url))

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: 'Live Product',
  prototype: 'Working Prototype',
  experimental: 'Experimental',
  concept: 'Product Concept',
}
