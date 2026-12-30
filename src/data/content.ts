export const profile = {
  name: 'Rohit Kumar',
  firstName: 'Rohit',
  lastName: 'KUMAR',
  role: 'Full Stack Developer',
  email: 'rohuu2320@gmail.com',
  phone: '8766334031',
  github: 'https://github.com/ruvace66',
  linkedin: 'https://www.linkedin.com/in/rohit-kumar-ruv2q/',
  training: 'Dice Academy — Full Stack Web Development',
} as const;

export interface Project {
  id: string;
  number: string;
  title: string;
  type: string;
  description: string;
  contribution?: string;
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  accent: string;
  gradientClass: string;
}

export const projects: Project[] = [
  {
    id: 'crumb-co',
    number: '01',
    title: 'Crumb & Co.',
    type: 'Personal Project',
    description:
      'A modern bakery website featuring product showcases, filtering, gallery, services, FAQs, animations and responsive layouts.',
    tech: ['React.js', 'JavaScript', 'CSS3', 'Responsive Design'],
    liveUrl: 'https://crumb-and-co-two.vercel.app/',
    githubUrl: 'https://github.com/ruvace66/bakery-shop',
    accent: '#FF7043',
    gradientClass: 'from-[#FF7043] via-[#FF5E7A] to-[#F472B6]',
  },
  {
    id: 'workora',
    number: '02',
    title: 'Workora',
    type: 'Collaborative Full Stack Project',
    description:
      'A MERN stack job portal designed to connect candidates and recruiters. My contribution focuses on frontend UI/UX, public pages, recruiter interfaces and responsive layouts.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/parthbhat-stack08/Workora',
    accent: '#8B5CF6',
    gradientClass: 'from-[#8B5CF6] via-[#6366F1] to-[#22D3EE]',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'layout' | 'server' | 'database' | 'wrench';
  color: string;
  gradient: string;
  rotation: string;
  skills: { name: string; color: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    color: '#FF7043',
    gradient: 'from-[#FF7043] to-[#F472B6]',
    rotation: 'rot-neg-1',
    skills: [
      { name: 'HTML5', color: '#FF7043' },
      { name: 'CSS3', color: '#22D3EE' },
      { name: 'JavaScript', color: '#FACC15' },
      { name: 'React.js', color: '#22D3EE' },
      { name: 'Tailwind CSS', color: '#22D3EE' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    color: '#8B5CF6',
    gradient: 'from-[#8B5CF6] to-[#6366F1]',
    rotation: 'rot-1',
    skills: [
      { name: 'Node.js', color: '#6EE7B7' },
      { name: 'Express.js', color: '#8B5CF6' },
      { name: 'REST APIs', color: '#F472B6' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    color: '#6EE7B7',
    gradient: 'from-[#6EE7B7] to-[#22D3EE]',
    rotation: 'rot-neg-2',
    skills: [
      { name: 'MongoDB', color: '#6EE7B7' },
      { name: 'Mongoose', color: '#FACC15' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    color: '#FACC15',
    gradient: 'from-[#FACC15] to-[#FF7043]',
    rotation: 'rot-2',
    skills: [
      { name: 'Git', color: '#FF7043' },
      { name: 'GitHub', color: '#8B5CF6' },
      { name: 'VS Code', color: '#22D3EE' },
      { name: 'Vite', color: '#F472B6' },
    ],
  },
];

export interface JourneyStep {
  title: string;
  detail: string;
  color: string;
  icon: string;
}

export const journeySteps: JourneyStep[] = [
  {
    title: 'Full Stack Web Development training',
    detail: 'Completed structured full stack web development training at Dice Academy.',
    color: '#FF7043',
    icon: '🎓',
  },
  {
    title: 'Learning modern frontend development',
    detail: 'Studied HTML, CSS, JavaScript and modern UI building with Tailwind CSS.',
    color: '#FACC15',
    icon: '✏️',
  },
  {
    title: 'Exploring React & component architecture',
    detail: 'Went deeper into React.js, component thinking and reusable UI patterns.',
    color: '#F472B6',
    icon: '⚛️',
  },
  {
    title: 'Practising backend & REST API development',
    detail: 'Built APIs with Node.js and Express.js, working with MongoDB and Mongoose.',
    color: '#8B5CF6',
    icon: '🛠️',
  },
  {
    title: 'Building personal & collaborative projects',
    detail: 'Shipped personal projects like Crumb & Co. and contributed frontend work to the collaborative Workora project.',
    color: '#22D3EE',
    icon: '🚀',
  },
  {
    title: 'Continuous learning & improvement',
    detail: 'Always learning, always building — refining skills through hands-on practice.',
    color: '#6EE7B7',
    icon: '🌱',
  },
];
