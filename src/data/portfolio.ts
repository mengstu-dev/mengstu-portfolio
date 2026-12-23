export type SkillIconName =
  | 'flutter'
  | 'dart'
  | 'nodejs'
  | 'express'
  | 'firebase'
  | 'postgresql'
  | 'pgadmin'
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'gemini';

export type SocialPlatformId = 'github' | 'linkedin' | 'telegram' | 'whatsapp' | 'imo';

export type ProjectCategory = 'Mobile Application' | 'Website';

export interface SkillItem {
  name: string;
  icon: SkillIconName;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: SkillIconName[];
  technologyLabels: string[];
  /**
   * Drop your real screenshot into `public/images/projects/<filename>`
   * and set e.g. `./images/projects/national-id-system.png`.
   * Leave empty to display an honest placeholder frame.
   */
  screenshot: string;
  /** Controls framing inside the uniform 16:10 thumbnail container. */
  screenshotFit?: 'landscape' | 'portrait';
  /** Leave empty until you add your real repository URL. */
  githubUrl: string;
  /** Optional. The Live Demo button renders only when this URL is provided. */
  liveUrl: string;
  /** Optional. When true, displays the Live Demo button directly below the screenshot image. */
  liveDemoBelowImage?: boolean;
}

export interface SocialLink {
  id: SocialPlatformId;
  name: string;
  /** Friendly handle or phone number displayed when configured. */
  handle?: string;
  /** Placeholder text displayed while `url` is still empty. */
  placeholderHandle: string;
  /** Set your real full URL (e.g. "https://github.com/your-username"). */
  url: string;
  description: string;
}

export interface DirectContactItem {
  id: SocialPlatformId | 'email';
  label: string;
  displayValue: string;
  /** Full clickable URI (`https://...`, `mailto:...`, `tel:...`, etc.). */
  href: string;
  isPlaceholder: boolean;
}

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR YOUR PORTFOLIO
 * Edit this file to update your profile photo, CV, social links, education
 * placeholders, project screenshots, repository links, and contact endpoint.
 * ============================================================================
 */
export const portfolioData = {
  personal: {
    name: 'Mengstu Birhan',
    initials: 'MB',
    greeting: "Hello, I'm",
    headline: 'Mengstu Birhan.',
    title: 'Mobile Application Developer',
    heroSummary: 'I build mobile and web applications using modern technologies.',
    careerGoal: 'Software Developer',
    educationStatus: 'Fourth-Year Computer Science Student',
    university: 'Woldia University',
    location: 'Ethiopia',
    availabilityLabel: 'Open to opportunities & collaborations',
    aboutParagraphs: [
      'I am Mengstu Birhan, a fourth-year Computer Science student passionate about software development and technology. I enjoy creating mobile applications and web applications that solve real-world problems. I have developed several projects using Flutter, Dart, Firebase, Node.js, Express, PostgreSQL, and TypeScript. I am continuously improving my programming skills and working toward becoming a professional software developer.',
    ],
    /**
     * Portrait image stored at `public/images/profile-photo.webp`.
     */
    profileImage: './images/profile-photo.webp',
    profileImageAlt: 'Mengstu Birhan',
  },

  cv: {
    label: 'Download CV',
    /**
     * Drop your real CV PDF into `public/cv/Mengstu-Birhan-CV.pdf`
     * and set this to `'./cv/Mengstu-Birhan-CV.pdf'`.
     */
    filePath: '',
    downloadName: 'Mengstu-Birhan-CV.pdf',
  },

  /**
   * Confirmed technologies only. Do not add unconfirmed technologies here.
   */
  skillCategories: [
    {
      id: 'mobile',
      title: 'Mobile Development',
      subtitle: 'Cross-platform mobile apps',
      items: [
        { name: 'Flutter', icon: 'flutter' },
        { name: 'Dart', icon: 'dart' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend and Database',
      subtitle: 'APIs, servers & data management',
      items: [
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Express', icon: 'express' },
        { name: 'Firebase', icon: 'firebase' },
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'pgAdmin', icon: 'pgadmin' },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'Modern frontend fundamentals',
      items: [
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'css' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'TypeScript', icon: 'typescript' },
      ],
    },
  ] satisfies SkillCategory[],

  /**
   * Your confirmed projects. Add real screenshots, GitHub URLs, and optional
   * Live Demo URLs as they become ready.
   */
  projects: [
    {
      id: 'george-language-school-website',
      title: 'George Language School Website',
      category: 'Website',
      description:
        'A language school website with information about the school, courses, teachers, branches, gallery, online classes, and contact information.',
      technologies: ['typescript'],
      technologyLabels: ['TypeScript'],
      screenshot: './images/projects/george-language-school.png',
      screenshotFit: 'landscape',
      githubUrl: '',
      liveUrl: 'https://george-language-school.vercel.app',
    },
    {
      id: 'ai-english-learning-app',
      title: 'AI English Tutor',
      category: 'Mobile Application',
      description:
        'An AI-powered English learning application that helps users improve their English through interactive AI-assisted learning.',
      technologies: ['flutter', 'dart', 'firebase', 'gemini'],
      technologyLabels: ['Flutter', 'Dart', 'Firebase', 'Google Gemini AI'],
      screenshot: './images/projects/ai-english-tutor.jpg',
      screenshotFit: 'portrait',
      githubUrl: 'https://github.com/mengstu-dev/ai_english_learning_app',
      liveUrl: 'https://ai-english-learning-app-p7su.netlify.app',
    },
    {
      id: 'superplatform',
      title: 'SuperPlatform',
      category: 'Mobile Application',
      description:
        'A mobile social platform with a personalized content feed and social interaction features.',
      technologies: ['dart', 'flutter'],
      technologyLabels: ['Dart', 'Flutter'],
      screenshot: './images/projects/superplatform.jpg',
      screenshotFit: 'portrait',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'expense-tracker-app',
      title: 'Expense Tracker App',
      category: 'Mobile Application',
      description:
        'A personal and business finance tracking application with income and expense management, budget monitoring, transaction history, and spending visualization.',
      technologies: ['dart', 'flutter'],
      technologyLabels: ['Dart', 'Flutter'],
      screenshot: './images/projects/expense-tracker.jpg',
      screenshotFit: 'portrait',
      githubUrl: '',
      liveUrl: 'https://mengstu-birhan.netlify.app/',
      liveDemoBelowImage: true,
    },
    {
      id: 'national-id-system',
      title: 'National ID System',
      category: 'Mobile Application',
      description: 'A digital national identification system project.',
      technologies: ['flutter', 'firebase'],
      technologyLabels: ['Flutter', 'Firebase'],
      screenshot: './images/projects/national-id-system.png',
      screenshotFit: 'landscape',
      githubUrl: '',
      liveUrl: '',
    },
  ] satisfies ProjectItem[],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      status: 'Fourth-Year Computer Science Student',
      institution: 'Woldia University',
      location: 'Ethiopia',
      period: '2016 E.C. – 2019 E.C.',
      summary:
        'Currently in my fourth year studying Computer Science at Woldia University in Ethiopia (2016 E.C. – 2019 E.C.), building practical mobile, web, and backend projects while strengthening my software development skills.',
      focusAreas: [
        'Mobile Application Development (Flutter & Dart)',
        'Web Development (HTML, CSS, JavaScript & TypeScript)',
        'Backend & Database (Node.js, Express, Firebase, PostgreSQL & pgAdmin)',
      ],
    },
  ],

  socialLinks: [
    {
      id: 'github',
      name: 'GitHub',
      handle: 'github.com/mengstu-dev',
      placeholderHandle: 'github.com/your-username',
      url: 'https://github.com/mengstu-dev',
      description: 'Source code and project repositories',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'linkedin.com/in/mengstu-birhan-8b6521456',
      placeholderHandle: 'linkedin.com/in/your-profile',
      url: 'https://www.linkedin.com/in/mengstu-birhan-8b6521456',
      description: 'Professional profile and career updates',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      handle: '@wldu2026',
      placeholderHandle: '@your_telegram_username',
      url: 'https://t.me/wldu2026',
      description: 'Fast direct messaging',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: '+251967020035',
      placeholderHandle: '+000 000 000 000',
      url: 'https://wa.me/251967020035',
      description: 'Quick chat and inquiries',
    },
    {
      id: 'imo',
      name: 'imo',
      handle: '+251967020035',
      placeholderHandle: '+000 000 000 000 (imo)',
      url: 'tel:+251967020035',
      description: 'Phone contact fallback for imo',
    },
  ] satisfies SocialLink[],

  contact: {
    /**
     * Direct email address.
     */
    email: 'mengstu2779@gmail.com',
    emailPlaceholderDisplay: 'your.email@example.com',

    /**
     * Working Form Backend (Formspree).
     * Public form endpoint — no private keys or passwords are stored here.
     */
    formEndpoint: 'https://formspree.io/f/mdezwkol',

    /**
     * Direct contact links shown beside the form.
     * Keep empty `href` until you enter your real details.
     */
    directContacts: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        displayValue: 'linkedin.com/in/mengstu-birhan-8b6521456',
        href: 'https://www.linkedin.com/in/mengstu-birhan-8b6521456',
        isPlaceholder: false,
      },
      {
        id: 'telegram',
        label: 'Telegram',
        displayValue: '@wldu2026',
        href: 'https://t.me/wldu2026',
        isPlaceholder: false,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '+251967020035',
        href: 'https://wa.me/251967020035',
        isPlaceholder: false,
      },
      {
        id: 'imo',
        label: 'imo (Call / Contact)',
        displayValue: '+251967020035',
        href: 'tel:+251967020035',
        isPlaceholder: false,
      },
      {
        id: 'email',
        label: 'Email',
        displayValue: 'mengstu2779@gmail.com',
        href: 'mailto:mengstu2779@gmail.com',
        isPlaceholder: false,
      },
    ] satisfies DirectContactItem[],
  },
} as const;

export const navItems = [
  { key: 'home', label: 'Home', href: '#home' },
  { key: 'about', label: 'About', href: '#about' },
  { key: 'skills', label: 'Skills', href: '#skills' },
  { key: 'projects', label: 'Projects', href: '#projects' },
  { key: 'education', label: 'Education', href: '#education' },
  { key: 'social', label: 'Social', href: '#social' },
  { key: 'contact', label: 'Contact', href: '#contact' },
] as const;
