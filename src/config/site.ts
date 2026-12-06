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
  role?: string
  problem?: string
  solution?: string
  future?: string
  experience?: string
  journeyNote?: string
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
  professionalName: 'Abhishek Kumar',
  shortName: 'Abhishek',
  monogram: { letter1: 'A', letter2: 'J' },
  location: 'Patna, Bihar, India',
  education: 'B.Tech in Computer Science and Engineering (Core) — First Year, Amity University Patna',
  primaryHeadline: "I don't just build websites. I build digital experiences that solve real problems.",
  secondaryHeadline: 'Curiosity. Creativity. Code.',
  brandStatement:
    "I'm a Computer Science Engineering student at Amity University Patna, passionate about building technology-driven products that combine creativity, intelligent engineering and meaningful real-world impact.",
  /** Hero cinematic copy (matches the final creative brief). */
  heroGreeting: "Hey, I'm",
  heroNameLine: 'Abhishek.',
  heroRolodex: 'I imagine. I design. I build.',
  heroTagline: 'Turning curiosity into meaningful technology.',
  heroLabel: 'Creative Developer · UI/UX Designer · Product Builder',
  heroDescription:
    "I'm a Computer Science Engineering student at Amity University Patna, building digital products at the intersection of creativity, artificial intelligence, cloud computing and thoughtful design. I believe great technology begins with curiosity and becomes meaningful through execution.",
  statusLine: 'Open to collaborations, internships, hackathons & startup projects.',
  identities: [
    'Creative Developer',
    'UI/UX Designer',
    'Product Builder',
    'AI & Cloud Enthusiast',
    'Computer Science Student',
  ],
  animatedTitles: [
    'CREATIVE DEVELOPER',
    'UI/UX DESIGNER',
    'PRODUCT BUILDER',
    'AI & CLOUD ENTHUSIAST',
    'COMPUTER SCIENCE STUDENT',
  ],
  /** Real profile portrait, verified against the image supplied with the brief. */
  portrait: '/abhishek-jha.jpg',
  portraitAlt: 'Portrait of Abhishek Jha',
  contact: {
    email: 'netabhishek896@gmail.com',
    phone: '',
    location: 'Patna, Bihar, India',
    preferredContactMethod: 'email' as 'email' | 'phone' | 'none',
  },
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/abhishekjhax63', handle: '@abhishekjhax63' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abhishek-kumar-b8102b440',
      handle: 'abhishek-kumar-b8102b440',
    },
    { id: 'instagram', label: 'Instagram', url: '', handle: '' },
    { id: 'email', label: 'Email', url: 'mailto:netabhishek896@gmail.com', handle: 'netabhishek896@gmail.com' },
  ] as SocialLink[],
  githubUsername: 'abhishekjhax63',
  about: [
    "I'm Abhishek Jha, a first-year Computer Science and Engineering student at Amity University Patna with a strong interest in technology, design and entrepreneurship.",
    'I enjoy transforming ideas into practical digital products, combining modern web development, user experience design, artificial intelligence and cloud technologies.',
    'My work ranges from building online utility platforms and community websites to exploring intelligent solutions for agriculture, healthcare, public safety and digital accessibility.',
    'I believe technology should not only look impressive but also solve meaningful problems. I’m constantly learning, experimenting and challenging myself to build better products.',
    'My long-term goal is to develop scalable technology solutions and contribute to innovative startups and impactful engineering projects.',
  ],
  educationCard: {
    university: 'Amity University Patna',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering (Core)',
    level: 'First Year',
    description:
      'Currently pursuing Computer Science and Engineering while actively exploring practical software development, innovative product ideas and technology-driven problem-solving beyond the classroom.',
    interests: [
      'Software Engineering',
      'Programming',
      'Artificial Intelligence',
      'Cloud Computing',
      'Computer Networks',
      'Web Technologies',
      'Entrepreneurship',
    ],
  },
  vision:
    'My vision is to build technology that creates meaningful impact. I want to combine artificial intelligence, cloud computing and thoughtful product design to develop solutions that are accessible, scalable and genuinely useful. I’m particularly interested in solving real-world challenges through innovative digital products and contributing to the next generation of technology-driven businesses.',
  visionFocus: [
    'Artificial Intelligence',
    'Cloud Computing',
    'Digital Accessibility',
    'Startup Innovation',
    'Scalable Products',
    'Technology for Social Impact',
  ],
  collaborationOptions: [
    'Website Development',
    'UI/UX Design',
    'Product Prototyping',
    'AI-powered Applications',
    'Startup Projects',
    'Cloud-based Solutions',
    'Hackathons',
    'Technical Communities',
  ],
  seo: {
    siteUrl: 'https://abhishekjha.dev',
    ogImage: '/og-cover.svg',
  },
} as const

export const skillGroups = [
  {
    id: 'web',
    title: 'Programming & Web',
    description: 'Core programming and browser-based product building.',
    skills: [
      { name: 'C Programming', stage: 'Learning', detail: 'Building programming fundamentals with C.' },
      { name: 'HTML5', stage: 'Building', detail: 'Structuring semantic, accessible web pages.' },
      { name: 'CSS3', stage: 'Building', detail: 'Creating responsive layouts and visual systems.' },
      { name: 'JavaScript', stage: 'Building', detail: 'Adding interaction and application behavior.' },
      { name: 'Responsive Web Design', stage: 'Building', detail: 'Designing interfaces for mobile through desktop.' },
      { name: 'Frontend Development', stage: 'Building', detail: 'Turning product ideas into usable web experiences.' },
      { name: 'API Integration', stage: 'Exploring', detail: 'Connecting interfaces with external services.' },
    ],
  },
  {
    id: 'design',
    title: 'UI/UX & Product Design',
    description: 'Interaction, usability and thoughtful product decisions.',
    skills: [
      { name: 'User Interface Design', stage: 'Building', detail: 'Creating clear visual hierarchies and components.' },
      { name: 'User Experience Design', stage: 'Exploring', detail: 'Shaping understandable, task-focused workflows.' },
      { name: 'Wireframing', stage: 'Building', detail: 'Mapping structure before visual polish.' },
      { name: 'Interactive Prototyping', stage: 'Building', detail: 'Testing ideas through working interface concepts.' },
      { name: 'Glassmorphism', stage: 'Exploring', detail: 'Using depth and translucency with restraint.' },
      { name: 'Motion Design', stage: 'Exploring', detail: 'Using motion to clarify state and guide attention.' },
      { name: 'Mobile-first Design', stage: 'Building', detail: 'Starting with small screens and touch use.' },
      { name: 'Product Thinking', stage: 'Exploring', detail: 'Connecting user needs, constraints and outcomes.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Backend',
    description: 'Foundational cloud concepts and connected product systems.',
    skills: [
      { name: 'AWS Cloud Fundamentals', stage: 'Learning', detail: 'Exploring foundational AWS services and concepts.' },
      { name: 'Cloud Computing Concepts', stage: 'Learning', detail: 'Learning how modern cloud systems are composed.' },
      { name: 'Supabase', stage: 'Exploring', detail: 'Working with hosted data and application services.' },
      { name: 'Database Integration', stage: 'Exploring', detail: 'Connecting product interfaces with persistent data.' },
      { name: 'Authentication Systems', stage: 'Exploring', detail: 'Understanding account and access workflows.' },
      { name: 'Git and GitHub', stage: 'Building', detail: 'Managing source code and collaborative workflows.' },
      { name: 'Vercel', stage: 'Building', detail: 'Deploying and iterating on web applications.' },
      { name: 'Web Hosting & Deployment', stage: 'Building', detail: 'Taking frontend projects from local builds to the web.' },
    ],
  },
  {
    id: 'emerging',
    title: 'AI & Emerging Tech',
    description: 'Areas currently being explored through product experiments.',
    skills: [
      { name: 'Artificial Intelligence', stage: 'Exploring', detail: 'Exploring practical AI product applications.' },
      { name: 'Computer Vision Concepts', stage: 'Exploring', detail: 'Learning visual detection and counting workflows.' },
      { name: 'AI-assisted Development', stage: 'Building', detail: 'Using AI tools to support implementation and iteration.' },
      { name: 'Prompt Engineering', stage: 'Exploring', detail: 'Refining instructions for useful model outputs.' },
      { name: 'Intelligent Automation', stage: 'Exploring', detail: 'Identifying repetitive tasks that software can simplify.' },
      { name: 'AI-powered Product Development', stage: 'Exploring', detail: 'Prototyping product experiences that use AI responsibly.' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Tools used to prototype, build and ship digital work.',
    skills: [
      { name: 'Trae IDE', stage: 'Building', detail: 'AI-assisted development environment.' },
      { name: 'Visual Studio Code', stage: 'Building', detail: 'Editor for everyday programming and web development.' },
      { name: 'Lovable', stage: 'Exploring', detail: 'Rapidly prototyping product interfaces.' },
      { name: 'GitHub', stage: 'Building', detail: 'Source control, repositories and collaboration.' },
      { name: 'Google AI Studio', stage: 'Exploring', detail: 'Experimenting with generative AI models and prompts.' },
    ],
  },
] as const

export const hackathonProfile = {
  name: 'PromptWars Patna',
  description:
    'Participated with an agriculture-focused technology solution, exploring AI-assisted development and presenting the concept.',
  result: 'Self-reported first-round result: rank 8, score 95%.',
  sourceNote: 'Self-reported; not presented as a win or independently verified result.',
}

export const creatorMilestones = {
  audienceReach: { value: '7M+', published: false },
  earnings: { value: '$1,500+', published: false },
}

/* ============================================================
 *  PROJECTS
 * ============================================================ */
export const projects: Project[] = [
  {
    id: 'formshala',
    title: 'FORMSHALA',
    subtitle: 'Digital Utility Platform',
    category: 'Digital Product / Product Development',
    status: 'live',
    featured: true,
    summary:
      'A multi-utility web platform for everyday document, photo, PDF and digital-service tasks, designed to make useful tools easier to find and finish.',
    description:
      'Formshala brings common photo, print, document, PDF, creative and public-service workflows into one accessible digital workspace. Its public site emphasizes ready-to-use browser tools and explains where processing remains on-device or uses network services.',
    highlights: [
      'Passport and ID photo preparation',
      'Photo cropping and print layouts',
      'Marriage biodata and invitation makers',
      'PDF and image utilities',
      'Creative and document tools',
      'Government service links',
      'Responsive workflows for everyday use',
    ],
    tech: ['Web Platform', 'Image Processing', 'Document Tools', 'Responsive UI'],
    gallery: [
      '/project-visuals/formshala/home-desktop.webp',
      '/project-visuals/formshala/home-mobile.webp',
    ],
    accent: 'gold',
    links: [
      { label: 'Visit Live Website', url: 'https://www.formshala.in/' },
      { label: 'View Source Code', url: 'https://github.com/abhishekjhax63/formshala' },
    ],
    role: 'Creator and Product Developer',
    problem:
      'Everyday photo, document and online-service tasks can require several tools and confusing workflows, especially for people who just need to get a practical job done.',
    solution:
      'Formshala groups commonly needed photo, print, document, PDF, creative and public-service tools in one searchable platform with clear, task-focused entry points.',
    future:
      'Continue improving accessibility, mobile workflows and the breadth of practical tools while keeping privacy and processing behavior clear to users.',
    experience:
      'The public site is organized around familiar task categories and clear entry points, with responsive layouts and visible notes about tool availability and privacy.',
    journeyNote:
      'Built as a practical product rather than a single-purpose demo, with an expanding set of everyday utility workflows.',
  },
  {
    id: 'aws-builder-group',
    title: 'AWS Builder Community',
    subtitle: 'Amity University Patna',
    category: 'Technology Community Platform',
    status: 'live',
    featured: true,
    summary:
      'A community-focused website for students exploring cloud computing, technical events, collaborative learning and hands-on innovation.',
    description:
      'A modern digital home for AWS-related student engagement at Amity University Patna. The deployed site features community storytelling, learning links, event and gallery areas, people profiles and a student suggestion box.',
    highlights: [
      'Community homepage and builder stories',
      'AWS learning exploration links',
      'Upcoming and past event sections',
      'Community photo gallery',
      'Student builder and leadership profiles',
      'Student suggestion box',
      'Responsive layouts',
    ],
    tech: ['React', 'TypeScript', 'Responsive UI', 'Community Platform'],
    gallery: [
      '/project-visuals/aws-community/home-desktop.webp',
      '/project-visuals/aws-community/home-mobile.webp',
    ],
    accent: 'ice',
    links: [
      { label: 'Visit Live Website', url: 'https://aws-community-taupe.vercel.app/' },
      { label: 'View Source Code', url: 'https://github.com/abhishekjhax63/aws-community' },
    ],
    role: 'Website Developer and UI/UX Designer',
    problem:
      'Students interested in cloud computing need a welcoming place to discover learning opportunities, community activities and ways to contribute.',
    solution:
      'The website presents the student builder community, its learning direction, visual event journal and suggestion channel in a single experience.',
    future:
      'Events, member records and other community features can grow as verified information is published. No unlisted or planned feature is presented as already live.',
    experience:
      'The live site uses a visual journal, community profiles and clear routes to learning, events and student suggestions.',
    journeyNote:
      'The work combines interface design and implementation for a deployed student community website.',
  },
  {
    id: 'krishak',
    title: 'KRISHAK',
    subtitle: 'AgriTech Prototype',
    category: 'AI · AgriTech · Geospatial Technology',
    status: 'prototype',
    featured: true,
    summary:
      'Krishak is an agriculture-focused technology project exploring intelligent solutions for Indian farmers through AI assistance, digital land mapping, disaster awareness, weather information and agricultural market insights.',
    description:
      'An agriculture-focused technology prototype designed to help farmers access agricultural information, field insights, disaster risk information, and digital assistance. Functionality is clearly labelled as prototype.',
    highlights: [
      'AI-powered agricultural assistance',
      'Digital land mapping',
      'Khata and Khesra-based land identification',
      'Flood and disaster risk visualization',
      'Weather monitoring',
      'Crop recommendations',
      'Mandi price information',
      'Land dispute reporting',
      'Hindi and English voice assistance',
    ],
    tech: ['AI', 'Geospatial Mapping', 'Localization', 'Prototype'],
    gallery: [
      '/project-visuals/krishak/home-desktop.webp',
      '/project-visuals/krishak/home-mobile.webp',
    ],
    accent: 'ice',
    links: [
      { label: 'View Source Code', url: 'https://github.com/abhishekjhax63/krishak' },
      { label: 'Open Prototype', url: 'https://krishak-one.vercel.app/' },
    ],
    role: 'Product Builder',
    problem:
      'Farmers often need land, weather, crop, risk and market information in one place, with interfaces that account for local context and language.',
    solution:
      'Krishak explores a bilingual, offline-first agriculture PWA with field mapping, weather, crop-risk and mandi-information workflows. It remains a prototype, and demo data is labelled.',
    future:
      'Validate workflows with farmers and domain experts, strengthen data provenance and expand dependable regional coverage before presenting it as a production service.',
  },
]

/* ============================================================
 *  INNOVATION LAB — clearly labelled by maturity
 * ============================================================ */
export const labProjects: Project[] = [
  {
    id: 'sentinelx',
    title: 'SentinelX',
    category: 'Cybersecurity / Mobile Innovation',
    status: 'concept',
    featured: false,
    summary: 'A smartphone security concept exploring theft signals, emergency alerts and device recovery.',
    description:
      'SentinelX explores how a phone could detect potential theft risks and support recovery through alerts, guardian connections and security-event workflows.',
    highlights: [
      'Risk-based threat detection concept',
      'SIM removal alert flow',
      'Emergency alarm concept',
      'Guardian-device connectivity',
      'Location recovery concepts',
      'Security-event monitoring',
    ],
    tech: ['Mobile Security', 'Risk Signals', 'Concept'],
    gallery: [],
    accent: 'platinum',
    links: [{ label: 'View Source Code', url: 'https://github.com/abhishekjhax63/SENTINELX' }],
  },
  {
    id: 'visioncount',
    title: 'VisionCount AI',
    category: 'Artificial Intelligence / Computer Vision',
    status: 'experimental',
    featured: false,
    summary: 'An experiment exploring real-time people detection and occupancy analytics from camera input.',
    description:
      'VisionCount AI is an experimental computer-vision project concept for detecting people in a camera feed and translating movement into useful occupancy information.',
    highlights: [
      'Real-time people detection concept',
      'Entry and exit tracking',
      'Occupancy monitoring',
      'Unique visitor counting',
      'Analytics dashboard concept',
    ],
    tech: ['Computer Vision', 'Detection', 'Experimental'],
    gallery: [],
    accent: 'ice',
    links: [],
  },
  {
    id: 'life-guard',
    title: 'Life Guard',
    category: 'Healthcare / Public Safety',
    status: 'concept',
    featured: false,
    summary: 'An emergency-response prototype concept for exploring accident alerts and location-based assistance.',
    description:
      'Life Guard explores an accident-detection workflow that could help someone request assistance quickly. It is a concept, not an operational emergency service.',
    highlights: [
      'Accident detection workflow concept',
      'Emergency countdown',
      'Relative notification flow',
      'Nearby hospital discovery concept',
      'Location-based emergency assistance',
    ],
    tech: ['Public Safety', 'Location Workflows', 'Concept'],
    gallery: [],
    accent: 'gold',
    links: [],
  },
  {
    id: 'e-purohit',
    title: 'E-Purohit',
    category: 'Digital Services',
    status: 'concept',
    featured: false,
    summary: 'A digital service concept exploring simpler discovery and booking for traditional religious services.',
    description:
      'E-Purohit explores a platform that could connect people seeking puja services with acharyas through clearer service discovery and booking flows.',
    highlights: [
      'Puja booking concept',
      'Acharya and Yajman interfaces',
      'Service discovery',
      'Panchang integration concept',
      'Digital booking workflows',
    ],
    tech: ['Digital Services', 'Booking Workflows', 'Concept'],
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
    summary: 'A creator marketplace concept connecting content creators with brands and clipping campaigns.',
    description:
      'Clipora explores creator onboarding, campaign discovery and transparent performance workflows for a creator economy marketplace.',
    highlights: [
      'Creator onboarding',
      'Campaign discovery',
      'Performance tracking concept',
      'Reward and payout workflows',
    ],
    tech: ['Creator Economy', 'Marketplace', 'Concept'],
    gallery: [],
    accent: 'ice',
    links: [],
  },
]

/* ============================================================
 *  LEADERSHIP
 * ============================================================ */
export const leadership = {
  heading: 'Learning. Building. Leading.',
  intro:
    'I build alongside other people: contributing to student technology communities, campus initiatives, hackathons and digital content.',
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
    id: 'beginning',
    label: 'Chapter 01',
    title: 'Beginning in Technology',
    description: 'Starting a Computer Science and Engineering journey at Amity University Patna.',
    icon: 'GraduationCap',
  },
  {
    id: 'web',
    label: 'Chapter 02',
    title: 'Exploring Programming & Web Development',
    description: 'Learning programming fundamentals and building responsive web experiences.',
    icon: 'Code2',
  },
  {
    id: 'products',
    label: 'Chapter 03',
    title: 'Building Digital Products',
    description: 'Turning practical ideas into products such as Formshala and community websites.',
    icon: 'Rocket',
  },
  {
    id: 'community',
    label: 'Chapter 04',
    title: 'Joining Technology Communities',
    description: 'Connecting with student builders and contributing to campus technology initiatives.',
    icon: 'Users',
  },
  {
    id: 'hackathons',
    label: 'Chapter 05',
    title: 'Participating in Hackathons',
    description: 'Exploring ideas, collaborating under time pressure and learning through building.',
    icon: 'Swords',
  },
  {
    id: 'ai-cloud',
    label: 'Chapter 06',
    title: 'Exploring AI & Cloud',
    description: 'Developing foundations in AI and cloud computing through study and product experiments.',
    icon: 'Cloud',
  },
  {
    id: 'entrepreneurship',
    label: 'Chapter 07',
    title: 'Working Toward Entrepreneurship',
    description: 'Learning how to shape useful products into thoughtful, sustainable ventures.',
    icon: 'Rocket',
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
export const collaborationOptions = site.collaborationOptions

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
  live: 'Live / Deployed',
  prototype: 'Working Prototype',
  experimental: 'Experimental',
  concept: 'Product Concept',
}
