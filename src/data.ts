export type SkillGroup = {
  title: string;
  items: { name: string; level: number }[];
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
  icon: 'smartphone' | 'shopping-cart' | 'database' | 'globe';
};

export type EducationItem = {
  institution: string;
  period: string;
  award: string;
};

export type Certification = {
  title: string;
  issuer: string;
  status: string;
  description?: string;
};

export const profile = {
  name: 'Hajara Fawmi',
  role: 'UI/UX Designer  |  Full Stack Developer',
  tagline: 'Designing human-friendly interfaces. Building responsive, end-to-end web applications.',
  summary:
    'Motivated HNDIT undergraduate with hands-on experience in UI/UX design and full-stack web development. Skilled in Figma, HTML, CSS, Bootstrap, JavaScript, PHP, Laravel, MySQL, Git, and Postman. Passionate about designing user-friendly interfaces and developing responsive web applications. Eager to contribute, learn, and grow as a UI/UX Designer or Full Stack Developer.',
  location: '305, Panawala Road, Eheliyagoda',
  phone: '0740686118',
  phoneHref: '+94740686118',
  email: 'hajara.fawmi@gmail.com',
  github: 'https://github.com/Hajara-Fawmi',
  githubHandle: 'Hajara-Fawmi',
  linkedin: 'https://www.linkedin.com/in/hajara-fawmi-745ba42ba',
};

export const education: EducationItem[] = [
  {
    institution: 'Sri Lanka Institute of Advanced Technological Education (SLIATE)',
    period: '2024 – Present',
    award: 'Higher National Diploma in Information Technology',
  },
  {
    institution: 'Muslim Ladies College, Colombo-04',
    period: '2020 – 2023',
    award: 'G.C.E. Advanced Level',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'UI/UX Design',
    items: [
      { name: 'Figma', level: 90 },
      { name: 'Wireframing', level: 88 },
      { name: 'Prototyping', level: 86 },
      { name: 'Draw.io', level: 80 },
      { name: 'User Flows', level: 82 },
      { name: 'Responsive Design', level: 85 },
      { name: 'User Research', level: 70 },
    ],
  },
  {
    title: 'Front-End',
    items: [
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 90 },
      { name: 'Bootstrap', level: 88 },
      { name: 'JavaScript', level: 80 },
      { name: 'Responsive Web Design', level: 88 },
    ],
  },
  {
    title: 'Back-End & Database',
    items: [
      { name: 'PHP', level: 82 },
      { name: 'Laravel', level: 80 },
      { name: 'MySQL', level: 85 },
      { name: 'Microsoft Access', level: 75 },
      { name: 'SQL', level: 84 },
    ],
  },
  {
    title: 'Tools & Other',
    items: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 86 },
      { name: 'Postman', level: 78 },
      { name: 'VS Code', level: 92 },
      { name: 'AI Chatbot Integration', level: 75 },
      { name: 'REST API Basics', level: 72 },
    ],
  },
];

export const softSkills = [
  'Communication',
  'Teamwork',
  'Problem Solving',
  'Critical Thinking',
  'Time Management',
  'Adaptability',
  'Creativity',
  'Attention to Detail',
  'Fast Learner',
];

export const certifications: Certification[] = [
  {
    title: 'UI/UX Design for Beginners',
    issuer: 'Alison',
    status: 'Completed',
    description:
      'Covered UI/UX fundamentals, user-centered design, wireframing, prototyping, usability principles, and design best practices.',
  },
  {
    title: 'Full Stack Development',
    issuer: 'Academic DSJ',
    status: 'Ongoing',
  },
];

export const workshops = [
  {
    title: 'Software Industrial Field Visit',
    org: 'N Soft Solution (Pvt) Ltd',
  },
];

export const projects: Project[] = [
  {
    name: 'Student Assignment Deadline Tracker',
    tagline: 'Android app with a built-in "Panic Mode" alert',
    description:
      'A mobile application that helps students track assignment deadlines, with a built-in "Panic Mode" alert feature. Developed as a coursework assignment using Java, MVVM architecture, and Room Database.',
    tags: ['Java', 'MVVM', 'Room Database', 'Android'],
    links: [{ label: 'GitHub', url: 'https://github.com/Hajara-Fawmi/Assignment-Deadline-Tracker' }],
    icon: 'smartphone',
  },
  {
    name: 'ANB Mobile Shop Management System',
    tagline: 'Full-stack Laravel system with an integrated AI chatbot',
    description:
      'A full-stack mobile shop management system built with Laravel, PHP, MySQL, HTML, CSS, Bootstrap, and JavaScript. Designed a responsive, user-friendly interface and integrated an AI chatbot to enhance customer support. Implemented product management, user authentication, and database functionality using GitHub for version control.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'AI Chatbot'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Hajara-Fawmi/anb_mobile_project' },
    ],
    icon: 'shopping-cart',
  },
  {
    name: 'ANB Mobile Database System',
    tagline: 'Relational MySQL database for a mobile shop',
    description:
      'Designed and developed a MySQL database for a mobile shop management system. Created tables, relationships, and SQL queries to manage business data efficiently, applying database design principles to ensure accurate and organized data management.',
    tags: ['MySQL', 'SQL', 'Database Design'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Hajara-Fawmi/ANB_Mobile_Database_System' },
    ],
    icon: 'database',
  },
  {
    name: 'ANB Mobile Business Website',
    tagline: 'Responsive business website on Google Sites',
    description:
      'A business website built using Google Sites as a first-year academic project. Designed a responsive, user-friendly interface with product and company information.',
    tags: ['Google Sites', 'Responsive Design'],
    links: [{ label: 'Visit', url: 'https://sites.google.com/view/anb-mobile/home' }],
    icon: 'globe',
  },
];

export const interests = [
  'UI/UX Design',
  'Full Stack Web Development',
  'Front-End Development',
  'Web Application Development',
  'Mobile App UI Design',
  'User Experience Research',
  'Graphic Design',
  'Learning New Technologies',
];

export const languages = [
  { name: 'English', level: 'Intermediate', value: 60 },
  { name: 'Sinhala', level: 'Fluent', value: 90 },
  { name: 'Tamil', level: 'Native', value: 100 },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
