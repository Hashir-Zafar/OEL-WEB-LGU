export type SessionBlock = 'Morning' | 'Afternoon' | 'Break';

export interface DisciplineTrack {
  id: string;
  code: string;
  name: string;
  lead: string;
  labRoom: string;
  summary: string;
  highlights: string[];
}

export interface Speaker {
  id: string;
  name: string;
  discipline: string;
  featured?: boolean;
  role: string;
  sessionSummary: string;
  sessionId: string;
  bio: string;
  abstract: string;
  talks?: string[];
  image: string;
  alt: string;
}

export interface ProgrammeSession {
  id: string;
  time: string;
  duration: string;
  block: SessionBlock;
  title: string;
  room: string;
  speakerName?: string;
  description: string;
}

export interface VisitorRegistration {
  passCode: string;
  fullname: string;
  rollno: string;
  email: string;
  mobile: string;
  institution: string;
  programme: string;
  attending: 'student' | 'teacher' | 'guest';
  sessions: ('morning' | 'afternoon')[];
  selectedSessionIds: string[];
  visitdate: string;
  arrival: string;
  guests: number;
  access: string;
  createdAt: string;
}

export const CAMPUS_PHOTO = {
  src: '/assets/aistudio/image_7576484d.png',
  alt: 'Lahore Garrison University main campus building and lawn in Sector C, Phase VI, DHA, Lahore',
  caption: 'Lahore Garrison University — Main Campus, Sector C, Phase VI, DHA, Lahore.',
};

export const DISCIPLINE_TRACKS: DisciplineTrack[] = [
  {
    id: 'programming',
    code: '01',
    name: 'Programming & Systems',
    lead: 'Undergraduate Core Faculty',
    labRoom: 'Hall B · Student Showcase',
    summary:
      'Foundational problem-solving in C++, Python, algorithms, and operating systems — culminating in live final-year capstone prototypes.',
    highlights: [
      'Algorithmic problem-solving & data structures',
      'Systems programming & concurrent architectures',
      'Live student software project demonstrations',
    ],
  },
  {
    id: 'databases',
    code: '02',
    name: 'Databases & Networks',
    lead: 'Infrastructure & Security Lab',
    labRoom: 'Lab 1 · Network & Security Suite',
    summary:
      'Relational database engineering, distributed storage, enterprise routing, and defensive network operations tested in real lab topologies.',
    highlights: [
      'Relational schema design & query optimization',
      'Campus network topologies & packet inspection',
      'Ethical hacking & defensive hardening demo',
    ],
  },
  {
    id: 'ai',
    code: '03',
    name: 'Artificial Intelligence',
    lead: 'Dr. Ayesha Khan',
    labRoom: 'Hall A · 10:00 AM Keynote',
    summary:
      'Applied machine learning, computer vision, and intelligent automation tailored to real-world Pakistani enterprise and healthcare challenges.',
    highlights: [
      'Machine learning fundamentals for beginners',
      'Applied AI adoption across Pakistani industry',
      'Supervised & neural model evaluation walkthroughs',
    ],
  },
  {
    id: 'web',
    code: '04',
    name: 'Web Engineering',
    lead: 'Mr. Bilal Ahmed',
    labRoom: 'Lab 2 · 11:00 AM Workshop',
    summary:
      'Semantic HTML architecture, responsive layout systems, WCAG accessibility standards, and high-performance frontend engineering.',
    highlights: [
      'Accessible markup & semantic document structure',
      'Modern CSS Grid, Flexbox, and responsive breakpoints',
      'Hands-on web design workshop in Lab 2',
    ],
  },
];

export const SPEAKERS: Speaker[] = [
  {
    id: 'ayesha-khan',
    name: 'Dr. Ayesha Khan',
    discipline: 'Artificial Intelligence',
    featured: true,
    role: 'Professor of Artificial Intelligence',
    sessionSummary: '10:00 AM · Hall A',
    sessionId: 'keynote-ai',
    bio: 'Leads applied machine learning research and introduces core AI concepts for incoming undergraduates.',
    abstract:
      'An accessible keynote demystifying how supervised learning and neural networks move from university research notebooks into real deployments across Pakistani fintech, agriculture, and healthcare.',
    talks: ['Machine learning for beginners', 'AI in Pakistani industry'],
    image: '/src/assets/images/speaker_ayesha_hd_1796276986812.jpg',
    alt: 'Portrait of Dr. Ayesha Khan',
  },
  {
    id: 'bilal-ahmed',
    name: 'Mr. Bilal Ahmed',
    discipline: 'Web Engineering',
    role: 'Web Design & Accessibility Instructor',
    sessionSummary: '11:00 AM · Lab 2',
    sessionId: 'web-workshop',
    bio: 'Builds fast, accessible websites and teaches the undergraduate web engineering course.',
    abstract:
      'A practical studio workshop showing how clean semantic structure, keyboard-first navigation, and disciplined visual hierarchy produce fast websites that work across every screen size.',
    talks: ['Semantic layout architecture', 'Accessible responsive interfaces'],
    image: '/src/assets/images/speaker_bilal_hd_1796276987076.jpg',
    alt: 'Portrait of Mr. Bilal Ahmed',
  },
  {
    id: 'sana-malik',
    name: 'Ms. Sana Malik',
    discipline: 'Cyber Security',
    role: 'Application Security Researcher',
    sessionSummary: '01:30 PM · Lab 1',
    sessionId: 'cyber-demo',
    bio: 'Shows how attackers think so that you can architect and verify safer software systems.',
    abstract:
      'A live attack-and-defense walkthrough in Lab 1 exposing common web and network misconfigurations, followed by concrete defensive engineering practices.',
    talks: ['Live threat analysis walkthrough', 'Building defensive software habits'],
    image: '/src/assets/images/speaker_sana_hd_1796276988953.jpg',
    alt: 'Portrait of Ms. Sana Malik',
  },
];

export const PROGRAMME_SESSIONS: ProgrammeSession[] = [
  {
    id: 'welcome-tour',
    time: '09:00',
    duration: '60 min',
    block: 'Morning',
    title: 'Welcome and department tour',
    room: 'Hall A',
    description: 'Opening address by faculty followed by guided tours of the computing labs.',
  },
  {
    id: 'keynote-ai',
    time: '10:00',
    duration: '60 min',
    block: 'Morning',
    title: 'Keynote: Machine learning for beginners',
    room: 'Hall A',
    speakerName: 'Dr. Ayesha Khan',
    description: 'Foundational machine learning concepts and how AI is transforming Pakistani industry.',
  },
  {
    id: 'web-workshop',
    time: '11:00',
    duration: '90 min',
    block: 'Morning',
    title: 'Web design workshop',
    room: 'Lab 2',
    speakerName: 'Mr. Bilal Ahmed',
    description: 'Hands-on session covering semantic structure, responsive layouts, and web accessibility.',
  },
  {
    id: 'lunch-break',
    time: '12:30',
    duration: '60 min',
    block: 'Break',
    title: 'Lunch and prayer break',
    room: 'CS Block Courtyard',
    description: 'Midday recess before afternoon demonstrations and student project exhibitions.',
  },
  {
    id: 'cyber-demo',
    time: '13:30',
    duration: '60 min',
    block: 'Afternoon',
    title: 'Cyber security live demo',
    room: 'Lab 1',
    speakerName: 'Ms. Sana Malik',
    description: 'Live threat walkthrough demonstrating common vulnerabilities and defensive engineering.',
  },
  {
    id: 'project-showcase',
    time: '14:30',
    duration: '90 min',
    block: 'Afternoon',
    title: 'Student project showcase',
    room: 'Hall B',
    description: 'Final-year undergraduate teams present live software, networking, and AI prototypes.',
  },
];

export const INSTITUTION_SUGGESTIONS = [
  'Lahore Garrison University',
  'University of the Punjab',
  'GC University Lahore',
  'School or college',
];

export const PROGRAMME_OPTIONS = [
  { value: 'bscs', label: 'BS Computer Science' },
  { value: 'bsse', label: 'BS Software Engineering' },
  { value: 'bsit', label: 'BS Information Technology' },
  { value: 'undecided', label: 'Not sure yet' },
];
