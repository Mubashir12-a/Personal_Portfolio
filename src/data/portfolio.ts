export interface FlagshipProject {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  highlights: {
    label: string;
    detail: string;
  }[];
  accentColor: string;
  previewImage: string;
  liveDemoUrl: string;
  sourceCodeUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  type: 'Internship' | 'Certification';
  title: string;
  organization: string;
  duration: string;
  description: string;
  certificateImage: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution?: string;
  affiliation?: string;
  status: 'Current' | 'Completed';
}

export interface SocialItem {
  id: 'github' | 'linkedin' | 'leetcode' | 'instagram' | 'portfolio';
  label: string;
  href: string;
  isDemo?: boolean;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Mubashir Ahmad',
    monogram: 'MA',
    location: 'Srinagar, Jammu & Kashmir, India',
    locationShort: 'Srinagar, J&K',
    role: 'Full-Stack Web Developer | MERN Stack Specialist | BCA Honours Scholar',
    liveBadge: 'Currently pursuing BCA Honours & mastering Core Java',
    bioSummary:
      'Full-stack web developer who has completed a 3-year Bachelor of Computer Applications (BCA) and is currently pursuing BCA Honours. Focused on modern web technologies with hands-on production experience in the MERN stack, SQL/NoSQL cloud architectures, and cloud deployment pipelines, while actively mastering Java as a core programming language for strong object-oriented and algorithmic foundations.',
    email: 'ma2625645@gmail.com',
    resumeUrl: '/resume.html',
    avatarImage: '/profile/mubashir.jpg',
  },
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/Mubashir12-a' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mubashir-ahmad-867b712a5',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/MubashirAhmad/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/0__.mubashir.__0/',
    },
  ] satisfies SocialItem[],
  about: {
    heading: 'Engineering full-stack systems with strong CS fundamentals.',
    paragraphs: [
      'Transitioning from a 3-year Bachelor of Computer Applications (BCA) graduate into BCA Honours, I combine practical full-stack web engineering with foundational computer science, network security awareness, and core Java development.',
      'My workflow spans the entire software lifecycle—from designing relational and document schemas in PostgreSQL, Supabase, and MongoDB Atlas to shipping responsive React interfaces and decoupled cloud deployments on Cloudflare, Vercel, and Render.',
    ],
    focusAreas: [
      {
        index: '01',
        title: 'Core Java & Object-Oriented System Design',
        detail: 'Building strong algorithmic, data structure, and OOP foundations.',
      },
      {
        index: '02',
        title: 'Scalable Full-Stack Architectures',
        detail: 'Production MERN applications alongside PostgreSQL & Supabase.',
      },
      {
        index: '03',
        title: 'Cloud Edge Deployment & Security',
        detail: 'Edge hosting, JWT/RBAC, RLS policies, and secure API design.',
      },
    ],
  },
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Responsive, accessible & motion-rich interfaces',
      accent: '#5E9E8E',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Tailwind CSS',
      ],
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      subtitle: 'Secure server architectures & access control',
      accent: '#B58E6B',
      skills: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'JWT Authentication',
        'Role-Based Access Control (RBAC)',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & BaaS',
      subtitle: 'Relational, document & managed cloud persistence',
      accent: '#4A7C6F',
      skills: [
        'MongoDB',
        'MongoDB Atlas',
        'PostgreSQL',
        'MySQL',
        'Supabase (Auth, Database, Storage)',
      ],
    },
    {
      id: 'languages',
      title: 'Core Languages',
      subtitle: 'Systems, web & algorithmic foundations',
      accent: '#9C7A5B',
      skills: [
        'Java (Core Language in active focus)',
        'JavaScript',
        'TypeScript',
        'SQL',
        'Python (Foundational AI/ML)',
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud, Deployment & Developer Tools',
      subtitle: 'Edge hosting, media CDNs, transactional email & tooling',
      accent: '#5E9E8E',
      skills: [
        'AWS',
        'Cloudflare (Pages/DNS)',
        'Vercel',
        'Render',
        'Netlify',
        'Cloudinary (Media CDN)',
        'Resend (Transactional Email & OTP)',
        'Git',
        'GitHub',
        'VS Code',
        'Antigravity',
      ],
    },
  ] satisfies SkillCategory[],
  flagshipProjects: [
    {
      id: 'portfolio-builder',
      badge: 'College Capstone Project',
      title: 'Full-Stack Portfolio Builder Platform',
      tagline:
        'Multi-user SaaS-style portfolio creation & publishing platform with verified onboarding and role-based access.',
      description:
        'A complete MERN-stack web application enabling students and professionals to create, customize, and manage structured developer portfolios with secure authentication and cloud media management.',
      techStack: [
        'MongoDB Atlas',
        'Express.js',
        'React.js',
        'Node.js',
        'JWT Auth',
        'Resend API',
        'Cloudinary',
        'Cloudflare',
        'Render',
      ],
      highlights: [
        {
          label: 'Authentication & Verification',
          detail:
            'Implemented JWT authentication paired with Resend for automated email OTP verification during onboarding.',
        },
        {
          label: 'Role-Based Access Control (RBAC)',
          detail:
            'Distinct permission layers and dashboard views for standard users and administrators.',
        },
        {
          label: 'Cloud Media Pipeline',
          detail:
            'Integrated Cloudinary for optimized profile image and asset uploads.',
        },
        {
          label: 'Decoupled Cloud Deployment',
          detail:
            'Hosted the React frontend on Cloudflare for edge performance, Node/Express backend on Render, and data persistence on MongoDB Atlas.',
        },
      ],
      accentColor: '#5E9E8E',
      previewImage: '/projects/portfolio-builder.jpg',
      liveDemoUrl: 'https://portfolio-builder.online/',
      sourceCodeUrl: 'https://github.com/Mubashir12-a/Portfolio_Builder',
    },
    {
      id: 'mkd-mobility-keeper',
      badge: 'Flagship Full-Stack App',
      title: 'MKD — Mobility Keeper Digital',
      tagline:
        'Smart multi-vehicle management, expense analytics, and maintenance tracking platform.',
      description:
        'A comprehensive digital garage and vehicle lifecycle management system allowing users to register multiple vehicles under a single profile and monitor fuel efficiency, maintenance logs, compliance expiries, and total ownership costs through visual dashboards.',
      techStack: [
        'React (Vite)',
        'Tailwind CSS',
        'Node.js',
        'Supabase (PostgreSQL, Auth, RLS, Storage)',
        'Data Visualization Charts',
      ],
      highlights: [
        {
          label: 'Multi-Vehicle Profile Management',
          detail:
            'Unified user accounts via Supabase Auth supporting multiple cars/bikes with isolated per-vehicle records.',
        },
        {
          label: 'Fuel, Mileage & Expense Analytics',
          detail:
            'Interactive charts and KPI cards tracking fuel logs, real-time mileage calculations, and total cumulative investment per vehicle.',
        },
        {
          label: 'Maintenance & Compliance Tracking',
          detail:
            'Detailed service history logs, automated service reminders, vehicle health indicators, and document expiry tracking (insurance, PUC, registration).',
        },
      ],
      accentColor: '#B58E6B',
      previewImage: '/projects/mkd-mobility.jpg',
      liveDemoUrl: 'https://vehiclemanagement.my-p.workers.dev/',
      sourceCodeUrl: 'https://github.com/Mubashir12-a/VehicleManagement',
    },
  ] satisfies FlagshipProject[],
  experience: [
    {
      id: 'uptoskills',
      type: 'Internship',
      title: 'Web Development Intern',
      organization: 'Uptoskills',
      duration: '3 Months',
      description:
        'Built and styled responsive web interfaces, integrated frontend components with RESTful backend workflows, and collaborated on modern web development practices.',
      certificateImage: '/certificates/uptoskills-web-development.jpg',
    },
    {
      id: 'nielit-srinagar',
      type: 'Internship',
      title: 'Network Security Intern',
      organization: 'NIELIT Srinagar',
      duration: '3 Months',
      description:
        'Gained hands-on exposure to network protocols, vulnerability assessment fundamentals, traffic analysis, and security best practices that inform secure backend API and authentication design.',
      certificateImage: '/certificates/nielit-srinagar-network-security.jpg',
    },
    {
      id: 'emly-labs',
      type: 'Internship',
      title: 'Python with AI/ML Intern',
      organization: 'Emly Labs',
      duration: '1 Month',
      description:
        'Worked with Python programming fundamentals, data handling, and introductory artificial intelligence and machine learning workflows.',
      certificateImage: '/certificates/emly-labs-ai-python.jpg',
    },
    {
      id: 'ccca-icms',
      type: 'Certification',
      title: 'CCCA (Certificate Course in Computer Applications)',
      organization: 'ICMS (Under Fastrack NIELIT)',
      duration: '1 Year',
      description:
        'Completed an intensive 1-year foundational program covering core computing systems, database concepts, programming logic, and software applications.',
      certificateImage: '/certificates/ccca-icms.svg',
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      id: 'bca-honours',
      period: '2026 – 2027 (Expected)',
      degree: 'Bachelor of Computer Applications (BCA Honours)',
      institution: 'Islamia College of Science and Commerce, Srinagar',
      affiliation: 'Affiliated with University of Kashmir',
      status: 'Current',
    },
    {
      id: 'bca',
      period: '2023 – 2026',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Islamia College of Science and Commerce, Srinagar',
      affiliation: 'Affiliated with University of Kashmir',
      status: 'Completed',
    },
    {
      id: 'class-12',
      period: '2021 – 2023',
      degree: 'Higher Secondary Education (Class 12th)',
      status: 'Completed',
    },
    {
      id: 'class-10',
      period: '2021',
      degree: 'Secondary School Education (Class 10th)',
      status: 'Completed',
    },
  ] satisfies EducationItem[],
};
