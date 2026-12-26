import ervosmartPreview from '../assets/ervosmart-preview.png';

export const visuals = {
  ervosmartPreview,
};

const contactEmail = 'shalangcharmain@gmail.com';

export const profile = {
  name: 'Shalang Leago',
  firstName: 'Shalang',
  lastName: 'Leago',
  title: 'Computer Science Graduate',
  location: 'Pretoria, Gauteng, South Africa',
  relocation: 'Willing to relocate within South Africa',
  headline: 'Building at the intersection of technology, data & business',
  interests: [
    'Software Development',
    'Software Engineering',
    'Data Science and Analysis',
    'Backend Development',
    'IT Support and Systems Support',
    'Business Analysis',
    'UI/UX Design',
  ],
  intro:
    'Working across software development, software engineering, and data science and analysis — building applications, designing and integrating systems, and using data to support decision-making.',
  about: [
    'I completed my Diploma in Computer Science at Tshwane University of Technology (TUT), focusing on software development and software engineering, and am currently pursuing an Advanced Diploma in Computer Science at the Soshanguve Campus, focusing on data science, software engineering and analysis.',
    'My work spans three connected areas: software development — building applications and software solutions; software engineering — designing, developing, integrating and improving software systems; and data science and analysis — using data and analytical approaches to understand problems and support decision-making.',
    'My path combines practical software development experience with exposure to technical support and business analysis — approaching problems with curiosity, structure and a willingness to keep learning.',
  ],
  objective:
    'Open to graduate trainee, junior software developer, junior software engineer, junior backend developer, graduate data analyst, IT support and systems support, business analyst graduate, and other entry-level technology opportunities.',
  contact: {
    email: contactEmail,
    gmailCompose: `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}`,
    phone: '+27 64 625 8512',
    phoneHref: 'tel:+27646258512',
    linkedin: 'https://www.linkedin.com/in/shalangleago',
    linkedinLabel: 'linkedin.com/in/shalangleago',
    github: 'https://github.com/shalang',
    githubLabel: 'github.com/shalang',
  },
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const experience = [
  {
    id: 'ikamvayouth',
    role: 'Branch Intern',
    organisation: 'IkamvaYouth',
    location: 'Mamelodi Branch',
    period: 'July 2026 – Present',
    status: 'Current',
    context: 'Administrative office environment · Technical support & process improvement',
    groups: [
      {
        title: 'Administrative & Technical Support',
        points: [
          'Providing administrative support at the branch.',
          'Troubleshooting printer-related issues, including resolving paper jams and inspecting printers to address faults.',
        ],
      },
      {
        title: 'Information Gathering & Business Analysis',
        points: [
          'Gathering information to investigate operational problems and identify process gaps.',
          'Investigating tutor reimbursement discrepancies, including cases where tutors appeared on payment records despite not having worked the relevant sessions.',
          'Introducing tutor schedules to improve coordination of tutoring sessions and better align attendance with reimbursement records.',
          'Considering practical improvements to support more efficient operations.',
        ],
      },
    ],
    exposure: [
      'Technical Support',
      'Information Gathering',
      'Process Analysis',
      'Problem Solving',
    ],
  },
  {
    id: 'icep',
    role: 'Software Developer Intern',
    organisation: 'ICEP',
    location: 'Project: MunicipalHub',
    repo: 'https://github.com/ICEP-DEV/IntelligentServices.Server/tree/server/',
    period: 'August 2025 – January 2026',
    status: 'Completed',
    context: 'Internship project · Collaborative software development',
    expandable: true,
    summary:
      'Contributed to MunicipalHub, a collaborative municipal service management platform supporting Citizen, Admin and Technician workflows — starting on the Node.js/Express.js backend and later taking on React frontend development and frontend–backend integration.',
    coreTech: ['react', 'nodejs', 'express', 'mysql'],
    note:
      'My focus began on backend development. I later took on React frontend development and integration responsibilities to help meet project deadlines.',
    detail: {
      about: {
        title: 'MunicipalHub — application context',
        note: 'Shared project context — describes the collaborative platform, not individual ownership.',
        description:
          'MunicipalHub is a municipal service management platform designed to support communication and service-related processes between citizens, administrators and technicians. Role-based workflows give each group the responsibilities and information relevant to its part of the service process.',
        roles: [
          {
            name: 'Citizen',
            description: 'Submitting municipal queries, complaints and service requests and following their progress.',
          },
          {
            name: 'Administrator',
            description: 'Reviewing and managing submitted requests and supporting administrative processes.',
          },
          {
            name: 'Technician',
            description: 'Handling assigned service requests and updating their progress.',
          },
        ],
        statuses: ['Submitted', 'In Review', 'Technician Assigned', 'Technician Onsite', 'Resolved'],
      },
      backend: {
        title: 'Backend development — Node.js & Express.js',
        subtitle: 'My contributions to REST APIs, data access and authentication',
        intro:
          'I initially focused on backend development using Node.js and Express.js, contributing to REST APIs that supported user authentication, submissions, data retrieval and municipal service request workflows.',
        apiGroups: [
          {
            title: 'Authentication & user accounts',
            items: [
              'User registration API — handling new user registration and capturing user information.',
              'Login API — implementing authentication functionality to allow users to access the system.',
              'Password reset API — developing password reset functionality, including the Forgot Password process and email integration using Nodemailer.',
            ],
          },
          {
            title: 'Queries, complaints & service requests',
            items: [
              'Query submission API — allowing citizens to lodge queries through the system.',
              'Complaint submission API — supporting the submission and management of complaints.',
              'Information retrieval APIs — retrieving application data from the database and making it available to the frontend.',
              'Service request functionality — supporting the submission, retrieval and management of municipal service requests.',
            ],
          },
        ],
        practices: [
          'Creating REST API endpoints, controllers and routes.',
          'Working with Express.js middleware and handling HTTP requests and responses.',
          'Connecting APIs to MySQL databases and using Sequelize ORM for database operations.',
          'Testing API functionality using Postman.',
          'Working with authentication and role-based access.',
        ],
      },
      frontend: {
        title: 'Frontend development — React',
        subtitle: 'Additional responsibilities taken on to help meet project deadlines',
        intro:
          'While my initial focus was backend development, I later contributed to React screens and functionality across the authentication, citizen, administrator and technician areas of the application.',
        areas: [
          {
            title: 'Authentication pages',
            items: [
              'Login page.',
              'User registration page.',
              'Forgot Password page.',
              'Password reset functionality and integration with the backend.',
            ],
          },
          {
            title: 'Citizen functionality',
            items: [
              'Citizen-facing dashboard and application interface.',
              'Forms for submitting municipal queries and complaints.',
              'Service request submission functionality.',
              'Interfaces for retrieving and displaying relevant service request information.',
              'Functionality for viewing service request progress and status.',
            ],
          },
          {
            title: 'Administrator functionality',
            items: [
              'Administrative interfaces for managing and reviewing submitted service requests.',
              'Viewing and retrieving query and complaint information.',
              'Supporting service request management and administrative workflows.',
              'Working with regional filtering functionality.',
            ],
          },
          {
            title: 'Technician functionality',
            items: [
              'Technician-facing interfaces.',
              'Supporting assigned service request workflows.',
              'Displaying relevant service request information.',
              'Supporting technician availability and service request status updates.',
            ],
          },
        ],
      },
      integration: {
        title: 'Frontend & backend integration',
        subtitle: 'Connecting React interfaces to Node.js / Express services',
        intro:
          'My contribution involved both developing backend functionality and connecting it to the frontend — wiring React interfaces to REST APIs rather than treating frontend and backend development as separate tasks.',
        points: [
          'Connecting frontend forms to backend REST API endpoints.',
          'Integrating login and registration functionality with backend authentication.',
          'Connecting the Forgot Password interface to the password reset API.',
          'Sending query, complaint and service request information from the frontend to the backend.',
          'Retrieving information from backend APIs and displaying it in the appropriate frontend interfaces.',
          'Handling API responses and errors.',
          'Integrating functionality according to the Citizen, Admin and Technician roles.',
          'Testing frontend and backend interactions to ensure functionality worked correctly.',
        ],
      },
      stack: {
        logoIds: [
          'javascript', 'react', 'vite', 'nodejs', 'express',
          'mysql', 'sequelize', 'tailwind', 'postman', 'figma', 'git', 'github',
        ],
        textItems: [
          { label: 'REST APIs', icon: 'api' },
          { label: 'Nodemailer', icon: 'mail' },
        ],
      },
      practices: [
        'Agile / Scrum development',
        'Sprint planning and sprint demonstrations',
        'Collaborative software development',
        'Debugging and troubleshooting',
        'API testing',
        'Frontend and backend integration testing',
        'Technical documentation',
        'Working with project requirements and deadlines',
      ],
    },
  },
  {
    id: 'webmax',
    role: 'WordPress Website Developer',
    organisation: 'WebMax',
    location: 'Online / Freelance',
    liveSite: 'https://ervosmart.co.za/',
    period: 'January 2025 – January 2026',
    duration: '1 Year',
    status: 'Completed',
    context: 'Online / Freelance · 1 Year',
    logo: 'wordpress',
    accent: 'wordpress',
    description:
      'During my one year of experience with WebMax, I gained practical experience in WordPress website development through online freelance work. One of the projects I worked on was ErvoSmart Landscaping.',
    groups: [
      {
        title: 'WordPress Website Development',
        points: [
          'Developing and customising websites using WordPress.',
          'Contributing to the development of the ErvoSmart Landscaping website.',
          'Customising website themes, layouts and page structures.',
          'Creating and organising website pages.',
          'Managing and updating website content.',
        ],
      },
      {
        title: 'Appearance, Navigation & Support',
        points: [
          'Improving website appearance, navigation and user experience.',
          'Applying responsive design principles for desktop, tablet and mobile devices.',
          'Troubleshooting basic website issues.',
        ],
      },
    ],
    exposure: ['WordPress', 'Responsive Design', 'Navigation & UX'],
  },
];

export const education = [
  {
    id: 'diploma',
    qualification: 'Diploma in Computer Science',
    institution: 'Tshwane University of Technology (TUT)',
    campus: null,
    period: 'February 2021 – February 2026',
    status: 'Completed',
    completion: null,
    focus: ['Software Development', 'Software Engineering'],
    summary: 'Gained a foundation in software design, development and engineering principles.',
    current: false,
  },
  {
    id: 'advanced-diploma',
    qualification: 'Advanced Diploma in Computer Science',
    institution: 'Tshwane University of Technology (TUT)',
    campus: 'Soshanguve Campus',
    period: 'March 2026 – Present',
    status: 'Currently pursuing',
    completion: 'Expected completion: 2027',
    focus: ['Data Science', 'Software Engineering', 'Analysis'],
    summary: 'Further developing skills in data-driven problem-solving, software engineering and analytical techniques.',
    current: true,
  },
];

export const skills = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: [
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'Java', logo: 'java' },
      { name: 'Python', logo: 'python' },
      { name: 'PHP', logo: 'php' },
    ],
  },
  {
    title: 'Frontend Development',
    icon: 'frontend',
    items: [
      { name: 'React', logo: 'react' },
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css3' },
      { name: 'Tailwind CSS', logo: 'tailwind' },
      { name: 'WordPress', logo: 'wordpress' },
      { name: 'Responsive design', logo: null },
    ],
  },
  {
    title: 'Backend Development',
    icon: 'backend',
    items: [
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express.js', logo: 'express' },
      { name: 'Python Flask', logo: null },
      { name: 'REST APIs', logo: null },
      { name: 'Authentication & API integration', logo: null },
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: [
      { name: 'MySQL', logo: 'mysql' },
      { name: 'Sequelize ORM', logo: null },
      { name: 'phpMyAdmin', logo: null },
    ],
  },
  {
    title: 'Development Tools',
    icon: 'tools',
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'Postman', logo: 'postman' },
      { name: 'VS Code', logo: null },
      { name: 'Figma', logo: 'figma' },
    ],
  },
  {
    title: 'Data & Business Analysis',
    icon: 'data',
    items: [
      { name: 'Microsoft Excel', logo: null },
      { name: 'Power Query', logo: null },
      { name: 'DAX', logo: null },
      { name: 'Data analysis', logo: null },
      { name: 'Data visualisation', logo: null },
      { name: 'Business process analysis', logo: null },
      { name: 'Requirements gathering', logo: null },
    ],
  },
];

export const marqueeLogos = [
  'javascript', 'java', 'python', 'php', 'react', 'nodejs', 'express',
  'html5', 'css3', 'tailwind', 'wordpress', 'mysql', 'git', 'github', 'postman', 'figma',
];

export const featuredProjects = [
  {
    id: 'municipalhub',
    title: 'MunicipalHub',
    context: 'ICEP Internship Project · August 2025 – January 2026',
    repo: 'https://github.com/ICEP-DEV/IntelligentServices.Server/tree/server/',
    repoNote: 'ICEP collaborative repository',
    category: 'Internship',
    summary:
      'A municipal service request management system supporting Citizen, Admin and Technician workflows, service requests, queries, complaints and status tracking.',
    contributions: [
      'Backend development with Node.js and Express.js, building REST APIs, authentication and application data logic.',
      'MySQL database work using Sequelize ORM.',
      'React frontend development and integration with backend APIs using Tailwind CSS.',
      'Exposure to role-based workflows, Postman, Figma and Git in a collaborative project.',
    ],
    stack: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Sequelize', 'Tailwind CSS'],
    logos: ['javascript', 'react', 'nodejs', 'express', 'mysql', 'tailwind'],
    preview: 'municipalhub',
    accent: 'lavender',
  },
  {
    id: 'fluidintellect',
    title: 'FluidIntellect (Lumora App)',
    context: 'Collaborative Project · TUT Faculty Dean AI Week / Feed Day',
    category: 'Collaborative',
    summary:
      'A collaborative project associated with Lumora App, presented at the TUT Faculty Dean AI Week / Feed Day. A project collaboration, not an employment position.',
    contributions: [
      'Developed Python Flask APIs.',
      'Contributed to application architecture with the team.',
      'Gained exposure to AI-related concepts and development.',
    ],
    stack: ['Python', 'Flask', 'API Development', 'Application Architecture'],
    logos: ['python'],
    preview: 'fluidintellect',
    accent: 'blue',
  },
  {
    id: 'iamwithyou',
    title: 'IAmWithYou',
    context: 'Personal Project · Under Development',
    repo: 'https://github.com/leagoshalang/IAmWithYou',
    repoNote: 'Personal project repository',
    category: 'Personal',
    summary:
      'An AI-powered personal organiser designed to help users organise tasks, subtasks, goals, schedules and productivity. Under development and not deployed.',
    contributions: [
      'User registration and login, JWT authentication and dashboard.',
      'Task and subtask management, goal management and milestones.',
      'Calendar and scheduling, progress tracking and AI-powered planning functionality in development.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MySQL', 'Sequelize', 'JWT', 'Tailwind CSS'],
    logos: ['react', 'javascript', 'nodejs', 'express', 'mysql', 'tailwind'],
    preview: 'iamwithyou',
    accent: 'peach',
    status: 'Under development',
  },
];

export const additionalProjects = [
  {
    id: 'library-management',
    title: 'Library Management System',
    category: 'Java',
    description: 'Java desktop app to manage books, students and lending.',
    role: 'Java desktop application development',
    stack: ['Java'],
    logos: ['java'],
    theme: 'lavender',
    preview: 'library',
    hoverNote: 'Books, students and lending in a Java desktop app',
  },
  {
    id: 'lookbooks',
    title: 'Lookbooks',
    category: 'Design',
    description: 'Designed company lookbooks.',
    role: 'Company lookbook design',
    stack: ['Canva'],
    logos: ['canva'],
    theme: 'peach',
    preview: 'lookbooks',
    hoverNote: 'Layout and visual design for company lookbooks',
  },
  {
    id: 'presentation-designs',
    title: 'Presentation Designs',
    category: 'Design',
    description: 'Created visually appealing presentations for clients.',
    role: 'Client presentation design',
    stack: ['Canva'],
    logos: ['canva'],
    theme: 'blue',
    preview: 'presentations',
    hoverNote: 'Visually structured slide designs for clients',
  },
  {
    id: 'uiux-designs',
    title: 'UI/UX Designs',
    category: 'Design',
    description: 'Crafted user interface and experience designs for web and mobile apps.',
    role: 'UI/UX design',
    stack: ['Figma'],
    logos: ['figma'],
    theme: 'mint',
    preview: 'uiux',
    hoverNote: 'Interface and experience designs for web and mobile',
  },
];

export const certifications = [
  {
    id: 'icep-backend',
    name: 'Backend Developer',
    issuer: 'ICEP',
    date: 'November 2025',
    image: 'backend',
    note: null,
  },
  {
    id: 'ibm-python',
    name: 'Python 101 for Data Science',
    issuer: 'IBM SkillsBuild',
    date: 'March 2025',
    image: 'python101',
    note: null,
  },
  {
    id: 'udemy-excel',
    name: 'Microsoft Excel: Business Intelligence with Power Query and DAX',
    issuer: 'Udemy',
    date: 'Date to be confirmed',
    image: null,
    note: 'Udemy certificate — not issued by Microsoft.',
  },
];
