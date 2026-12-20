import type { ProjectCategory, SocialPlatformId } from './portfolio';
import type { Language } from '../utils/i18n';

export interface Translations {
  meta: {
    pageTitle: string;
    metaDescription: string;
    skipLink: string;
  };
  header: {
    brandAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    nav: {
      home: string;
      about: string;
      skills: string;
      projects: string;
      education: string;
      social: string;
      contact: string;
    };
    langToggleLabel: string;
    langToggleTitle: string;
    langToggleAria: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    name: string;
    greeting: string;
    headline: string;
    title: string;
    summary: string;
    educationStatus: string;
    downloadCv: string;
    viewProjects: string;
    socialAria: string;
    placeholderSuffix: string;
    placeholderTitle: (name: string) => string;
    portraitAlt: string;
    portraitPlaceholderAria: string;
    portraitPlaceholderNote: string;
    floatingChip: string;
    cvPlaceholderAction: string;
    cvPlaceholderNote: string;
  };
  about: {
    eyebrow: string;
    title: string;
    university: string;
    location: string;
    paragraphs: string[];
    educationLabel: string;
    educationStatus: string;
    careerGoalLabel: string;
    careerGoalValue: string;
    snapshotLabel: string;
    snapshotValue: (projectsCount: number, skillsCount: number) => string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    skillsAria: (categoryTitle: string) => string;
    categories: Record<
      string,
      {
        title: string;
        subtitle: string;
      }
    >;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterGroupAria: string;
    filters: {
      all: string;
      mobile: string;
      website: string;
    };
    categoryLabels: Record<ProjectCategory, string>;
    techAria: string;
    screenshotAlt: (title: string) => string;
    screenshotPending: string;
    screenshotPlaceholder: string;
    liveDemo: string;
    github: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    degree: string;
    status: string;
    institution: string;
    location: string;
    period: string;
    summary: string;
    focusAria: string;
    focusAreas: string[];
  };
  social: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderBadge: string;
    placeholderAction: (name: string) => string;
    placeholderNote: (name: string) => string;
    descriptions: Record<SocialPlatformId, string>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    setupBadge: string;
    preferEmailPrefix: string;
    preferEmailSuffix: string;
    directLabels: Record<SocialPlatformId | 'email', string>;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sendingButton: string;
    formUnconfiguredHtml: string;
    formNotSentHtml: string;
    formNotSentToast: string;
    validationName: string;
    validationEmail: string;
    validationMessage: string;
    validationToast: string;
    sendSuccessHtml: string;
    sendSuccessToast: string;
    sendFailedPrefix: string;
    sendFailedGeneric: string;
    sendFailedToast: string;
    networkErrorHtml: string;
    networkErrorToast: string;
    placeholderToastPrefix: (action: string, note: string) => string;
  };
  footer: {
    copyright: (year: number, name: string) => string;
    builtWith: string;
    footerNavAria: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    meta: {
      pageTitle: 'Mengstu Birhan — Mobile Application Developer',
      metaDescription:
        'Personal software developer portfolio of Mengstu Birhan, a fourth-year Computer Science student at Woldia University building mobile, web, and backend applications with Flutter, Dart, Node.js, Express, Firebase, PostgreSQL, HTML, CSS, JavaScript, and TypeScript.',
      skipLink: 'Skip to main content',
    },
    header: {
      brandAria: 'Mengstu Birhan home',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      nav: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        education: 'Education',
        social: 'Social',
        contact: 'Contact',
      },
      langToggleLabel: 'አማ',
      langToggleTitle: 'Switch language to Amharic',
      langToggleAria: 'Switch language to Amharic',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      name: 'Mengstu Birhan',
      greeting: "Hello, I'm",
      headline: 'Mengstu Birhan.',
      title: 'Mobile Application Developer',
      summary: 'I build mobile and web applications using modern technologies.',
      educationStatus: 'Fourth-Year Computer Science Student',
      downloadCv: 'Download CV',
      viewProjects: 'View My Projects',
      socialAria: 'Social media links',
      placeholderSuffix: '(placeholder link)',
      placeholderTitle: (name) => `${name} — placeholder (update in src/data/portfolio.ts)`,
      portraitAlt: 'Mengstu Birhan',
      portraitPlaceholderAria: 'Profile photo placeholder for Mengstu Birhan',
      portraitPlaceholderNote: 'Add your photo at public/images/profile.png',
      floatingChip: 'Flutter • Node.js • PostgreSQL',
      cvPlaceholderAction: 'CV file',
      cvPlaceholderNote:
        'Add your PDF at public/cv/Mengstu-Birhan-CV.pdf and set cv.filePath in src/data/portfolio.ts.',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Focused on building practical, user-ready software.',
      university: 'Woldia University',
      location: 'Ethiopia',
      paragraphs: [
        'I am Mengstu Birhan, a fourth-year Computer Science student passionate about software development and technology. I enjoy creating mobile applications and web applications that solve real-world problems. I have developed several projects using Flutter, Dart, Firebase, Node.js, Express, PostgreSQL, and TypeScript. I am continuously improving my programming skills and working toward becoming a professional software developer.',
      ],
      educationLabel: 'Education',
      educationStatus: 'Fourth-Year Computer Science Student',
      careerGoalLabel: 'Career Goal',
      careerGoalValue: 'Software Developer',
      snapshotLabel: 'Portfolio Snapshot',
      snapshotValue: (projectsCount, skillsCount) =>
        `${projectsCount} Projects · ${skillsCount} Core Technologies`,
    },
    skills: {
      eyebrow: 'Technical Skills',
      title: 'Confirmed technologies I work with.',
      subtitle:
        'Organized across mobile development, backend & database engineering, and modern web fundamentals.',
      skillsAria: (categoryTitle) => `${categoryTitle} skills`,
      categories: {
        mobile: {
          title: 'Mobile Development',
          subtitle: 'Cross-platform mobile apps',
        },
        backend: {
          title: 'Backend and Database',
          subtitle: 'APIs, servers & data management',
        },
        web: {
          title: 'Web Development',
          subtitle: 'Modern frontend fundamentals',
        },
      },
    },
    projects: {
      eyebrow: 'My Projects',
      title: 'Selected mobile & web projects.',
      subtitle:
        'A showcase of my mobile applications built with Flutter & Dart and web development work using TypeScript.',
      filterGroupAria: 'Filter projects by category',
      filters: {
        all: 'All',
        mobile: 'Mobile Application',
        website: 'Website',
      },
      categoryLabels: {
        'Mobile Application': 'Mobile Application',
        Website: 'Website',
      },
      techAria: 'Technologies used',
      screenshotAlt: (title) => `Screenshot of ${title}`,
      screenshotPending: 'Screenshot pending',
      screenshotPlaceholder: 'Screenshot placeholder',
      liveDemo: 'Live Demo',
      github: 'GitHub',
      items: {
        'george-language-school-website': {
          title: 'George Language School Website',
          description:
            'A language school website with information about the school, courses, teachers, branches, gallery, online classes, and contact information.',
        },
        'ai-english-learning-app': {
          title: 'AI English Learning App',
          description:
            'An AI-powered English learning application that helps users improve their English through conversation practice, personalized learning plans, vocabulary, pronunciation practice, and progress tracking.',
        },
        superplatform: {
          title: 'SuperPlatform',
          description:
            'A mobile social platform with a personalized content feed and social interaction features.',
        },
        'expense-tracker-app': {
          title: 'Expense Tracker App',
          description:
            'A personal and business finance tracking application with income and expense management, budget monitoring, transaction history, and spending visualization.',
        },
        'national-id-system': {
          title: 'National ID System',
          description: 'A digital national identification system project.',
        },
      },
    },
    education: {
      eyebrow: 'Education',
      title: 'Academic background.',
      subtitle: 'Fourth-year Computer Science studies at Woldia University, Ethiopia.',
      degree: 'Bachelor of Science in Computer Science',
      status: 'Fourth-Year Computer Science Student',
      institution: 'Woldia University',
      location: 'Ethiopia',
      period: '2016 E.C. – 2019 E.C.',
      summary:
        'Currently in my fourth year studying Computer Science at Woldia University in Ethiopia (2016 E.C. – 2019 E.C.), building practical mobile, web, and backend projects while strengthening my software development skills.',
      focusAria: 'Key study focus areas',
      focusAreas: [
        'Mobile Application Development (Flutter & Dart)',
        'Web Development (HTML, CSS, JavaScript & TypeScript)',
        'Backend & Database (Node.js, Express, Firebase, PostgreSQL & pgAdmin)',
      ],
    },
    social: {
      eyebrow: 'Social Media',
      title: 'Connect across platforms.',
      subtitle: 'Find me on GitHub, LinkedIn, Telegram, WhatsApp, and imo.',
      placeholderBadge: 'Placeholder',
      placeholderAction: (name) => `${name} link`,
      placeholderNote: (name) => `Update your real ${name} URL in src/data/portfolio.ts.`,
      descriptions: {
        github: 'Source code and project repositories',
        linkedin: 'Professional profile and career updates',
        telegram: 'Fast direct messaging',
        whatsapp: 'Quick chat and inquiries',
        imo: 'Phone contact fallback for imo',
      },
    },
    contact: {
      eyebrow: 'Contact Me',
      title: "Let's build something useful together.",
      subtitle:
        'Reach out directly via LinkedIn, Telegram, WhatsApp, imo, or email — or send a message using the form below.',
      directTitle: 'Direct Contact',
      directSubtitle: 'Quick ways to reach me on LinkedIn, Telegram, WhatsApp, imo, or email.',
      setupBadge: 'Setup',
      preferEmailPrefix: 'Prefer email? Write directly to',
      preferEmailSuffix: 'or reach out on LinkedIn, Telegram, WhatsApp, or imo.',
      directLabels: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        telegram: 'Telegram',
        whatsapp: 'WhatsApp',
        imo: 'imo (Call / Contact)',
        email: 'Email',
      },
      formTitle: 'Send a Message',
      formSubtitle:
        'Include your name, email address, and a brief message about your project or opportunity.',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project, role, or question...',
      sendButton: 'Send Message',
      sendingButton: 'Sending...',
      formUnconfiguredHtml:
        '<strong>Form backend not configured yet.</strong> To receive real submissions on a static site, create a free Formspree endpoint and paste it into <code>contact.formEndpoint</code> in <code>src/data/portfolio.ts</code>. Submissions are intentionally disabled from faking delivery.',
      formNotSentHtml:
        '<strong>Message not sent:</strong> no form backend is configured yet. Create a free Formspree form and paste its URL into <code>contact.formEndpoint</code> in <code>src/data/portfolio.ts</code>.',
      formNotSentToast: 'Contact form backend is not configured yet — message was not sent.',
      validationName: 'Please enter your full name.',
      validationEmail: 'Please enter a valid email address.',
      validationMessage: 'Please enter a message (at least 10 characters).',
      validationToast: 'Please fix the highlighted fields before submitting.',
      sendSuccessHtml:
        '<strong>Message sent successfully.</strong> Thank you for reaching out — I will get back to you soon.',
      sendSuccessToast: 'Message sent successfully!',
      sendFailedPrefix: 'Sending failed:',
      sendFailedGeneric: 'The form service could not accept your message. Please try again later.',
      sendFailedToast: 'Could not send message. Please check your form endpoint or try again.',
      networkErrorHtml:
        '<strong>Network error:</strong> unable to reach the form endpoint. Check your connection and try again.',
      networkErrorToast: 'Network error while sending message.',
      placeholderToastPrefix: (action, note) => `${action} is currently a placeholder. ${note}`,
    },
    footer: {
      copyright: (year, name) => `© ${year} ${name}.`,
      builtWith: 'Built with HTML, CSS, and TypeScript.',
      footerNavAria: 'Footer navigation',
    },
  },

  am: {
    meta: {
      pageTitle: 'መንግስቱ ብርሃን — የሞባይል መተግበሪያ አልሚ',
      metaDescription:
        'የመንግስቱ ብርሃን የግል ፖርትፎሊዮ — በወልዲያ ዩኒቨርሲቲ 4ኛ ዓመት የኮምፒውተር ሳይንስ ተማሪ እና በFlutter፣ Dart፣ Node.js፣ Express፣ Firebase፣ PostgreSQL፣ HTML፣ CSS፣ JavaScript እና TypeScript የሞባይልና የድር መተግበሪያዎችን የሚገነባ አልሚ።',
      skipLink: 'ወደ ዋናው ይዘት ይዝለሉ',
    },
    header: {
      brandAria: 'መንግስቱ ብርሃን መነሻ',
      primaryNavAria: 'ዋና ማውጫ',
      mobileNavAria: 'የሞባይል ማውጫ',
      nav: {
        home: 'መነሻ',
        about: 'ስለ እኔ',
        skills: 'ክህሎቶች',
        projects: 'ፕሮጀክቶች',
        education: 'ትምህርት',
        social: 'ማህበራዊ ሚዲያ',
        contact: 'አግኙኝ',
      },
      langToggleLabel: 'EN',
      langToggleTitle: 'ቋንቋውን ወደ እንግሊዝኛ ቀይር',
      langToggleAria: 'ቋንቋውን ወደ እንግሊዝኛ ቀይር',
      themeToLight: 'ወደ ብሩህ ገጽታ ቀይር',
      themeToDark: 'ወደ ጨለማ ገጽታ ቀይር',
      openMenu: 'ማውጫውን ክፈት',
      closeMenu: 'ማውጫውን ዝጋ',
    },
    hero: {
      name: 'መንግስቱ ብርሃን',
      greeting: 'ሰላም፣ እኔ',
      headline: 'መንግስቱ ብርሃን።',
      title: 'የሞባይል መተግበሪያ አልሚ',
      summary: 'ዘመናዊ ቴክኖሎጂዎችን በመጠቀም የሞባይል እና የድር መተግበሪያዎችን እገነባለሁ።',
      educationStatus: '4ኛ ዓመት የኮምፒውተር ሳይንስ ተማሪ',
      downloadCv: 'ሲቪ አውርድ',
      viewProjects: 'ፕሮጀክቶቼን ይመልከቱ',
      socialAria: 'የማህበራዊ ሚዲያ አድራሻዎች',
      placeholderSuffix: '(ጊዜያዊ አድራሻ)',
      placeholderTitle: (name) => `${name} — ጊዜያዊ አድራሻ (በsrc/data/portfolio.ts ያስተካክሉ)`,
      portraitAlt: 'መንግስቱ ብርሃን',
      portraitPlaceholderAria: 'የመንግስቱ ብርሃን ፎቶ ቦታ',
      portraitPlaceholderNote: 'ፎቶዎን በpublic/images/profile.png ያስቀምጡ',
      floatingChip: 'Flutter • Node.js • PostgreSQL',
      cvPlaceholderAction: 'የሲቪ ፋይል',
      cvPlaceholderNote:
        'ሲቪዎን በpublic/cv/Mengstu-Birhan-CV.pdf ያስቀምጡ እና በsrc/data/portfolio.ts ውስጥ cv.filePath ያዘምኑ።',
    },
    about: {
      eyebrow: 'ስለ እኔ',
      title: 'ተግባራዊና ለተጠቃሚ ዝግጁ የሆኑ ሶፍትዌሮችን በመገንባት ላይ ያተኮረ።',
      university: 'ወልዲያ ዩኒቨርሲቲ',
      location: 'ኢትዮጵያ',
      paragraphs: [
        'እኔ መንግስቱ ብርሃን ነኝ፣ በወልዲያ ዩኒቨርሲቲ 4ኛ ዓመት የኮምፒውተር ሳይንስ ተማሪ እና ለሶፍትዌር ልማትና ቴክኖሎጂ ከፍተኛ ፍላጎት ያለኝ። እውነተኛ ችግሮችን የሚፈቱ የሞባይል እና የድር መተግበሪያዎችን መገንባት እወዳለሁ። Flutter፣ Dart፣ Firebase፣ Node.js፣ Express፣ PostgreSQL እና TypeScript በመጠቀም የተለያዩ ፕሮጀክቶችን ሰርቻለሁ። የፕሮግራሚንግ ክህሎቴን በቀጣይነት እያሻሻልኩ ብቁ ባለሙያ ሶፍትዌር አልሚ ለመሆን እየሰራሁ ነው።',
      ],
      educationLabel: 'ትምህርት',
      educationStatus: '4ኛ ዓመት የኮምፒውተር ሳይንስ ተማሪ',
      careerGoalLabel: 'የሙያ ግብ',
      careerGoalValue: 'ሶፍትዌር አልሚ',
      snapshotLabel: 'የፖርትፎሊዮ ማጠቃለያ',
      snapshotValue: (projectsCount, skillsCount) =>
        `${projectsCount} ፕሮጀክቶች · ${skillsCount} ዋና ቴክኖሎጂዎች`,
    },
    skills: {
      eyebrow: 'ቴክኒካዊ ክህሎቶች',
      title: 'የምጠቀምባቸው ቴክኖሎጂዎች።',
      subtitle: 'በሞባይል ልማት፣ ባክኤንድ እና ዳታቤዝ፣ እንዲሁም በዘመናዊ የድር ልማት ቴክኖሎጂዎች የተደራጁ።',
      skillsAria: (categoryTitle) => `የ${categoryTitle} ክህሎቶች`,
      categories: {
        mobile: {
          title: 'የሞባይል መተግበሪያ ልማት',
          subtitle: 'ባለብዙ-መድረክ የሞባይል መተግበሪያዎች',
        },
        backend: {
          title: 'ባክኤንድ እና ዳታቤዝ',
          subtitle: 'ኤፒአይዎች፣ ሰርቨሮች እና ዳታ አስተዳደር',
        },
        web: {
          title: 'የድር ልማት',
          subtitle: 'ዘመናዊ የፍሮንትኤንድ መሰረቶች',
        },
      },
    },
    projects: {
      eyebrow: 'ፕሮጀክቶቼ',
      title: 'የተመረጡ የሞባይል እና የድር ፕሮጀክቶች።',
      subtitle: 'በFlutter እና Dart የተገነቡ የሞባይል መተግበሪያዎችና በTypeScript የተሰሩ የድር ስራዎች።',
      filterGroupAria: 'ፕሮጀክቶችን በምድብ አጣራ',
      filters: {
        all: 'ሁሉም',
        mobile: 'የሞባይል መተግበሪያ',
        website: 'ድህረ-ገጽ',
      },
      categoryLabels: {
        'Mobile Application': 'የሞባይል መተግበሪያ',
        Website: 'ድህረ-ገጽ',
      },
      techAria: 'ጥቅም ላይ የዋሉ ቴክኖሎጂዎች',
      screenshotAlt: (title) => `የ${title} ስክሪንሾት`,
      screenshotPending: 'ስክሪንሾት በመጠባበቅ ላይ',
      screenshotPlaceholder: 'የስክሪንሾት ቦታ',
      liveDemo: 'ቀጥታ ማሳያ',
      github: 'GitHub',
      items: {
        'george-language-school-website': {
          title: 'ጆርጅ ቋንቋ ትምህርት ቤት ድህረ-ገጽ',
          description:
            'ስለ ትምህርት ቤቱ፣ ኮርሶች፣ መምህራን፣ ቅርንጫፎች፣ ጋለሪ፣ የመስመር ላይ ትምህርቶች እና የመገናኛ መረጃዎችን የሚያቀርብ የቋንቋ ትምህርት ቤት ድህረ-ገጽ።',
        },
        'ai-english-learning-app': {
          title: 'የኤአይ እንግሊዝኛ መማሪያ መተግበሪያ',
          description:
            'በውይይት ልምምድ፣ በግል የትምህርት እቅዶች፣ በቃላት፣ በአጠራር ልምምድ እና በእድገት ክትትል ተጠቃሚዎች እንግሊዝኛቸውን እንዲያሻሽሉ የሚረዳ በኤአይ የተደገፈ መተግበሪያ።',
        },
        superplatform: {
          title: 'ሱፐርፕላትፎርም (SuperPlatform)',
          description:
            'ግላዊ የተደረገ የይዘት ምግብ እና የማህበራዊ መስተጋብር ባህሪያት ያሉት የሞባይል ማህበራዊ መድረክ።',
        },
        'expense-tracker-app': {
          title: 'የወጪ መከታተያ መተግበሪያ',
          description:
            'የገቢና የወጪ አስተዳደር፣ የበጀት ክትትል፣ የግብይት ታሪክ እና የወጪ ግራፍ ማሳያ ያካተተ የግል እና የንግድ ፋይናንስ መከታተያ መተግበሪያ።',
        },
        'national-id-system': {
          title: 'ብሔራዊ መታወቂያ ስርዓት',
          description: 'የዲጂታል ብሔራዊ መታወቂያ ስርዓት ፕሮጀክት።',
        },
      },
    },
    education: {
      eyebrow: 'ትምህርት',
      title: 'የትምህርት ታሪክ።',
      subtitle: 'በወልዲያ ዩኒቨርሲቲ፣ ኢትዮጵያ የ4ኛ ዓመት የኮምፒውተር ሳይንስ ትምህርት።',
      degree: 'በኮምፒውተር ሳይንስ የመጀመሪያ ዲግሪ (BSc)',
      status: '4ኛ ዓመት የኮምፒውተር ሳይንስ ተማሪ',
      institution: 'ወልዲያ ዩኒቨርሲቲ',
      location: 'ኢትዮጵያ',
      period: '2016 ዓ.ም. – 2019 ዓ.ም.',
      summary:
        'በኢትዮጵያ ወልዲያ ዩኒቨርሲቲ 4ኛ ዓመት የኮምፒውተር ሳይንስ ትምህርቴን እየተከታተልኩ (2016 ዓ.ም. – 2019 ዓ.ም.) ተግባራዊ የሞባይል፣ የድር እና የባክኤንድ ፕሮጀክቶችን እየገነባሁ የሶፍትዌር ልማት ክህሎቴን እያጠናከርኩ እገኛለሁ።',
      focusAria: 'ዋና የትምህርት ትኩረት መስኮች',
      focusAreas: [
        'የሞባይል መተግበሪያ ልማት (Flutter & Dart)',
        'የድር ልማት (HTML, CSS, JavaScript & TypeScript)',
        'ባክኤንድ እና ዳታቤዝ (Node.js, Express, Firebase, PostgreSQL & pgAdmin)',
      ],
    },
    social: {
      eyebrow: 'ማህበራዊ ሚዲያ',
      title: 'በተለያዩ መድረኮች ይገናኙኝ።',
      subtitle: 'በGitHub፣ LinkedIn፣ Telegram፣ WhatsApp እና imo ያግኙኝ።',
      placeholderBadge: 'ጊዜያዊ',
      placeholderAction: (name) => `የ${name} አድራሻ`,
      placeholderNote: (name) => `እውነተኛውን የ${name} አድራሻ በsrc/data/portfolio.ts ያስተካክሉ።`,
      descriptions: {
        github: 'የኮድ ማከማቻ እና ፕሮጀክቶች',
        linkedin: 'ሙያዊ ፕሮፋይል እና የስራ መረጃዎች',
        telegram: 'ፈጣን ቀጥታ መልዕክት',
        whatsapp: 'ፈጣን ውይይት እና ጥያቄዎች',
        imo: 'ለimo የስልክ መገናኛ አማራጭ',
      },
    },
    contact: {
      eyebrow: 'አግኙኝ',
      title: 'ጠቃሚ ነገር በጋራ እንገንባ።',
      subtitle:
        'በLinkedIn፣ Telegram፣ WhatsApp፣ imo ወይም ኢሜል በቀጥታ ያግኙኝ — ወይም ከታች ባለው ቅጽ መልዕክት ይላኩ።',
      directTitle: 'ቀጥታ መገናኛ',
      directSubtitle: 'በLinkedIn፣ Telegram፣ WhatsApp፣ imo ወይም ኢሜል ፈጣን መገናኛ መንገዶች።',
      setupBadge: 'ማዋቀር',
      preferEmailPrefix: 'ኢሜል ይመርጣሉ? በቀጥታ ወደ',
      preferEmailSuffix: 'ይጻፉ ወይም በLinkedIn፣ Telegram፣ WhatsApp እና imo ያግኙኝ።',
      directLabels: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        telegram: 'Telegram',
        whatsapp: 'WhatsApp',
        imo: 'imo (ጥሪ / መገናኛ)',
        email: 'ኢሜል',
      },
      formTitle: 'መልዕክት ይላኩ',
      formSubtitle: 'ሙሉ ስምዎን፣ ኢሜልዎን እና ስለ ፕሮጀክትዎ ወይም እድሉ አጭር መልዕክት ያስገቡ።',
      nameLabel: 'ሙሉ ስም',
      namePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
      emailLabel: 'ኢሜል አድራሻ',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'መልዕክት',
      messagePlaceholder: 'ስለ ፕሮጀክትዎ፣ ስራው ወይም ጥያቄዎ ይንገሩኝ...',
      sendButton: 'መልዕክት ላክ',
      sendingButton: 'በመላክ ላይ...',
      formUnconfiguredHtml:
        '<strong>የቅጽ ሰርቨር ገና አልተዋቀረም።</strong> ከዚህ ድህረ-ገጽ እውነተኛ መልዕክቶችን ለመቀበል ነፃ የFormspree አድራሻ ፈጥረው በ<code>src/data/portfolio.ts</code> ውስጥ <code>contact.formEndpoint</code> ላይ ያስገቡ። መልዕክት እንደተላከ አስመስሎ ማሳየት ሆን ተብሎ ተሰናክሏል።',
      formNotSentHtml:
        '<strong>መልዕክቱ አልተላከም፦</strong> የቅጽ ሰርቨር ገና አልተዋቀረም። ነፃ የFormspree ቅጽ ፈጥረው አድራሻውን በ<code>src/data/portfolio.ts</code> ውስጥ <code>contact.formEndpoint</code> ላይ ያስገቡ።',
      formNotSentToast: 'የቅጽ ሰርቨሩ ገና አልተዋቀረም — መልዕክቱ አልተላከም።',
      validationName: 'እባክዎ ሙሉ ስምዎን ያስገቡ።',
      validationEmail: 'እባክዎ ትክክለኛ የኢሜል አድራሻ ያስገቡ።',
      validationMessage: 'እባክዎ መልዕክት ያስገቡ (ቢያንስ 10 ፊደላት)።',
      validationToast: 'እባክዎ ከመላክዎ በፊት የተመለከቱትን ቦታዎች ያስተካክሉ።',
      sendSuccessHtml:
        '<strong>መልዕክትዎ በተሳካ ሁኔታ ተልኳል።</strong> ስለተገናኙኝ አመሰግናለሁ — በቅርቡ እመልስልዎታለሁ።',
      sendSuccessToast: 'መልዕክትዎ በተሳካ ሁኔታ ተልኳል!',
      sendFailedPrefix: 'መላክ አልተሳካም፦',
      sendFailedGeneric: 'የቅጽ አገልግሎቱ መልዕክትዎን መቀበል አልቻለም። እባክዎ ቆይተው ይሞክሩ።',
      sendFailedToast: 'መልዕክቱን መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
      networkErrorHtml:
        '<strong>የኔትወርክ ችግር፦</strong> የቅጽ አገልግሎቱን ማግኘት አልተቻለም። ግንኙነትዎን አረጋግጠው ይሞክሩ።',
      networkErrorToast: 'መልዕክት በመላክ ላይ የኔትወርክ ችግር ተከስቷል።',
      placeholderToastPrefix: (action, note) => `${action} በአሁኑ ጊዜ ጊዜያዊ ነው። ${note}`,
    },
    footer: {
      copyright: (year, name) => `© ${year} ${name}።`,
      builtWith: 'በHTML፣ CSS እና TypeScript የተገነባ።',
      footerNavAria: 'የግርጌ ማውጫ',
    },
  },
};

export function getTranslations(lang: Language): Translations {
  return translations[lang];
}
