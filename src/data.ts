export type FocusArea = {
  code: string
  title: string
  description: string
  detail: string
}

export type CuriosityKind = 'math' | 'chess' | 'science' | 'tech' | 'exploration'

export type Curiosity = {
  kind: CuriosityKind
  title: string
  subtitle: string
  description: string
}

export type NowItem = {
  label: string
  text: string
}

export type NavLink = {
  href: string
  label: string
}

export type SocialLink = {
  id: 'email' | 'github' | 'discord' | 'x'
  label: string
  handle: string
  href?: string
}

export const navLinks: NavLink[] = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Focus' },
  { href: '#interests', label: 'Interests' },
  { href: '#now', label: 'Now' },
  { href: '#website', label: 'Website' },
]

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'imshubhampy@gmail.com',
    href: 'mailto:imshubhampy@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'imshubhampy',
    href: 'https://github.com/imshubhampy',
  },
  { id: 'discord', label: 'Discord', handle: 'py.shubham' },
  {
    id: 'x',
    label: 'X',
    handle: 'py.shubham',
    href: 'https://x.com/py.shubham',
  },
]

export const focusAreas: FocusArea[] = [
  {
    code: 'SYS',
    title: 'Computer Science',
    description:
      'Operating systems, memory management, system design, and low-level programming.',
    detail:
      'Tracing how processes, virtual memory, and syscalls turn code into execution.',
  },
  {
    code: 'AI',
    title: 'Artificial Intelligence',
    description:
      'AI reasoning, intelligent systems, and practical applications of machine learning.',
    detail:
      'Studying how models reason, where they fail, and what happens beyond prompt wrappers.',
  },
  {
    code: 'ENG',
    title: 'Software Engineering',
    description:
      'Building useful tools, understanding architecture, and solving real-world problems.',
    detail:
      'Designing clean abstractions and learning by rebuilding small versions of real tools.',
  },
  {
    code: 'LOW',
    title: 'Systems Programming',
    description:
      'Understanding what happens beneath the abstractions we use every day.',
    detail:
      'Peeling back runtimes and compilers to see how bytes, state, and hardware actually meet.',
  },
]

export const curiosities: Curiosity[] = [
  {
    kind: 'math',
    title: 'Mathematics',
    subtitle: 'ζ(s) = 0',
    description:
      'Abstract reasoning, patterns, and unsolved questions — the Riemann Hypothesis is one I find particularly fascinating.',
  },
  {
    kind: 'chess',
    title: 'Chess',
    subtitle: '1. e4 c5',
    description:
      'Preparation, opponent analysis, and how data and AI can sharpen decision-making over the board.',
  },
  {
    kind: 'tech',
    title: 'Technology',
    subtitle: 'Hardware → Infra',
    description:
      'Hardware, software, infrastructure, automation, and the engineering decisions behind modern tools.',
  },
  {
    kind: 'science',
    title: 'Science',
    subtitle: 'First Principles',
    description:
      'Understanding scientific concepts and the underlying rules that govern the physical world.',
  },
  {
    kind: 'exploration',
    title: 'Exploration',
    subtitle: 'Beyond the screen',
    description:
      'Travelling, playing games, and wandering into unfamiliar subjects just to see how they connect.',
  },
]

export const guidingQuestions: string[] = [
  'Could this be implemented differently?',
  'Is there a simpler or more efficient approach?',
  'What happens if we combine two seemingly unrelated ideas?',
  'Can I build a small version of this to understand how it works?',
]

export const nowItems: NowItem[] = [
  {
    label: 'Fundamentals',
    text: 'Strengthening core computer science intuition — from algorithms and data structures to how systems behave under the hood.',
  },
  {
    label: 'Building',
    text: 'Turning rough ideas into small, working software projects to learn by designing, debugging, and shipping.',
  },
  {
    label: 'AI & Reasoning',
    text: 'Exploring how modern AI systems work beneath the surface and how they reshape the way software is built.',
  },
  {
    label: 'Cross-pollination',
    text: 'Connecting ideas across mathematics, engineering, and strategy to discover new ways of thinking about problems.',
  },
]
