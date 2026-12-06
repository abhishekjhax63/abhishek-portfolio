export type DoorMaterial =
  | 'titanium'
  | 'glass'
  | 'server'
  | 'wood'
  | 'concrete'
  | 'chrome'

export interface Door {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  material: DoorMaterial
  accent: 'ice' | 'gold' | 'platinum'
  skills: string[]
  focus: string[]
}

export const doors: Door[] = [
  {
    id: 'development',
    number: '01',
    title: 'Web Development',
    tagline: 'Brushed Titanium',
    description:
      'Building fast, resilient web products from the ground up — component architecture, state, performance and shipping.',
    material: 'titanium',
    accent: 'platinum',
    skills: ['React', 'TypeScript', 'Node', 'APIs', 'Performance', 'Responsive UI'],
    focus: [
      'Component-driven front-end architecture',
      'Type-safe, maintainable codebases',
      'Performance budgets and optimisation',
      'Shipping real products, not demos',
    ],
  },
  {
    id: 'uiux',
    number: '02',
    title: 'UI/UX Design',
    tagline: 'Frosted Glass',
    description:
      'Designing interfaces that feel obvious. Systems, hierarchy, motion and accessibility working together.',
    material: 'glass',
    accent: 'ice',
    skills: ['Design Systems', 'Prototyping', 'Interaction', 'Accessibility', 'Motion', 'Figma'],
    focus: [
      'Interface systems and design tokens',
      'Interaction and motion design',
      'Accessibility-first thinking',
      'Clarity over decoration',
    ],
  },
  {
    id: 'ai-cloud',
    number: '03',
    title: 'AI & Cloud',
    tagline: 'Server Room',
    description:
      'Exploring intelligent systems and scalable cloud infrastructure — from model ideas to deployable services.',
    material: 'server',
    accent: 'ice',
    skills: ['AI', 'Cloud', 'APIs', 'Automation', 'Data', 'Deployment'],
    focus: [
      'Applied AI concepts and prototypes',
      'Cloud fundamentals and deployment',
      'Automation of repetitive work',
      'Turning models into usable features',
    ],
  },
  {
    id: 'entrepreneurship',
    number: '04',
    title: 'Entrepreneurship',
    tagline: 'Luxury Studio',
    description:
      'Taking products from problem to people. Validation, positioning, growth and ownership.',
    material: 'wood',
    accent: 'gold',
    skills: ['Product', 'Strategy', 'Growth', 'Marketing', 'Positioning', 'Ops'],
    focus: [
      'Idea to live product',
      'Product positioning and clarity',
      'Community-led early growth',
      'Building with ownership',
    ],
  },
  {
    id: 'community',
    number: '05',
    title: 'Community & Leadership',
    tagline: 'Architectural Concrete',
    description:
      'Organising technical events, growing student communities and connecting builders with opportunity.',
    material: 'concrete',
    accent: 'platinum',
    skills: ['Events', 'Leadership', 'Partnerships', 'Speaking', 'Operations', 'Networking'],
    focus: [
      'Technical event organisation',
      'Community growth and engagement',
      'Institutional networking',
      'Creating opportunity for others',
    ],
  },
  {
    id: 'creative-media',
    number: '06',
    title: 'Creative Media',
    tagline: 'Reflective Chrome',
    description:
      'Documentary-style storytelling, editing and creative marketing that makes ideas travel.',
    material: 'chrome',
    accent: 'ice',
    skills: ['Storytelling', 'Editing', 'Content', 'Marketing', 'Direction', 'Social'],
    focus: [
      'Narrative structure for short-form',
      'Editing and pacing',
      'Creative campaign thinking',
      'Audience-first distribution',
    ],
  },
]

export function getDoor(id: string): Door | undefined {
  return doors.find((d) => d.id === id)
}
