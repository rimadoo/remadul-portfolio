import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Code2,
  Server,
  Globe,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Layers,
  Cpu,
  Send,
  Check,
  Copy,
  RefreshCw,
  Search,
  Star,
  GitFork,
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Info,
  CheckCircle2,
  AlertCircle,
  Layout,
  GraduationCap,
  Briefcase,
  FlaskConical,
  Music,
  Users,
  Languages,
  Sun,
  Moon,
  Camera,
  FileText,
  Download,
  Image as ImageIcon,
  Shuffle,
  Command,
  BadgeCheck,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Upload,
  BarChart3,
  Sparkles
} from 'lucide-react';

/**
 * ============================================================================
 * 1. CENTRAL PORTFOLIO CONFIGURATION (MD REMADUL ISLAM)
 * ============================================================================
 */
const PORTFOLIO_CONFIG = {
  monogram: '<RI/>',
  name: 'MD REMADUL ISLAM',
  shortName: 'Remadul Islam',
  avatarUrl: '/profile.jpg',
  cvPdfUrl: '/MD_REMADUL_ISLAM_CV.pdf',
  role: 'Software Engineer · Full-Stack Developer · AI Researcher',
  tagline:
    'Building scalable full-stack web applications with Python (Django, Flask, FastAPI), React.js, Node.js, and C#, alongside deep learning research in PyTorch.',
  location: 'Dhaka 1230, Bangladesh',
  phone: '+880 1708-750154',
  email: 'remadahmed54@gmail.com',
  githubUsername: 'rimadoo',
  socials: {
    github: 'https://github.com/rimadoo',
    linkedin: 'https://www.linkedin.com/in/md-remadul-islam-582414399/'
  },
  quickStats: [
    { label: 'B.Sc. CSE CGPA', value: '3.23 / 4.00' },
    { label: 'Thesis Accuracy', value: '85.89% CIFAR-10' },
    { label: 'Internship', value: 'nTier Solutions Ltd' },
    { label: 'Core Stack', value: 'Django · React · Node' }
  ],
  about: {
    headline: 'Full-stack software engineering backed by production internship experience and deep learning research.',
    paragraphs: [
      'I am a Computer Science & Engineering undergraduate at IUBAT (expected March 2026) with a strong foundation in algorithms, object-oriented programming, and end-to-end web architecture. During my Software Developer Internship at nTier Solutions Ltd (Feb – May 2026), I worked on production applications using Django, Flask, FastAPI, and ReactJS while applying security practices like CORS, audit logging, user-story requirement analysis, and WBS estimation.',
      'Across my full-stack projects, I focus on clean architecture and practical problem-solving—from building LocalHub (a neighborhood gig and artisan marketplace) and BookStore (a hybrid B2C/C2C student book trading platform with admin approval workflows) to interactive JavaScript applications like Rimado Paribahan.',
      'In AI research, my B.Sc. thesis introduces a Hybrid Gabor CNN in PyTorch that integrates a learnable parametric Gabor branch with a residual depthwise attention mechanism, achieving 85.89% test accuracy on CIFAR-10 (+1.04 percentage points over an architecturally matched baseline) with fewer trainable parameters.'
    ],
    highlights: [
      { label: 'Python Backend', value: 'Django, Flask, FastAPI' },
      { label: 'Frontend', value: 'React.js, JS, Tailwind' },
      { label: 'Node & DB', value: 'Express, MongoDB, MySQL' },
      { label: 'AI Research', value: 'PyTorch & Gabor CNNs' }
    ]
  },
  thesis: {
    title: 'Hybrid Gabor CNN — Deep Learning Research Project (Thesis)',
    stack: ['Python', 'PyTorch', 'CIFAR-10', 'Mixed-Precision'],
    accuracy: '85.89%',
    baselineAcc: '84.85%',
    gain: '+1.04 pp',
    bullets: [
      'Integrated a learnable parametric Gabor convolutional branch with a conventional CNN stem in PyTorch.',
      'Designed a residual Gabor-guided attention mechanism using depthwise filter layers initialized as an identity mapping.',
      'Trained on CIFAR-10 with automated mixed-precision schedules (50 epochs, best validation 86.24%).',
      'Outperformed the matched Baseline CNN (84.85%, 393,842 params) with 392,634 trainable parameters.'
    ],
    outputs: [
      {
        id: 'final',
        label: 'Final Test Results',
        caption: 'Hybrid Gabor CNN (85.89% test acc, 0.4733 loss, 392,634 params) vs Baseline CNN (84.85%, 393,842 params).',
        image: '/research/final-results.png'
      },
      {
        id: 'perclass',
        label: 'Per-Class Accuracy',
        caption: 'Strongest gains on Airplane (+3.20%), Automobile (+3.10%), Dog (+3.10%), and Frog (+1.90%).',
        image: '/research/per-class.png'
      },
      {
        id: 'gabor',
        label: 'Gabor Parameters',
        caption: 'Learned Theta, Sigma, Lambda, Gamma, and Amplitude across 8 parametric Gabor filters.',
        image: '/research/gabor-params.png'
      },
      {
        id: 'hybrid_log',
        label: 'Hybrid Training Log',
        caption: '50-epoch Hybrid Gabor CNN training curve reaching 86.24% best validation accuracy in 593.7s.',
        image: '/research/hybrid-train.jpg'
      },
      {
        id: 'base_log',
        label: 'Baseline Training Log',
        caption: '50-epoch Baseline CNN training curve reaching 85.08% best validation accuracy in 567.7s.',
        image: '/research/baseline-train.png'
      }
    ]
  },
  experience: [
    {
      type: 'Internship',
      period: '20 Feb 2026 – 23 May 2026 · Dhaka',
      title: 'Web & Software Developer Intern',
      org: 'nTier Solutions Ltd — Uttara, Dhaka 1230',
      points: [
        'Worked on production applications built with Django, Flask, and FastAPI frameworks.',
        'Built frontend and backend features from scratch using Django and ReactJS, applying CORS security and audit logging.',
        'Conducted requirement analysis with user stories, WBS time estimation, UI wireframing, and quantitative progress reporting.'
      ]
    },
    {
      type: 'Training',
      period: 'Intensive Full-Stack Program',
      title: 'Web Development Training',
      org: 'Programming Hero',
      points: [
        'Undertook intensive training in full-stack technologies, specializing in React.js, JavaScript, and Bootstrap for modern web applications.'
      ]
    },
    {
      type: 'Leadership',
      period: 'University Technical Community',
      title: 'Member & Collaborative Contributor',
      org: 'IUBAT-IT Society',
      points: [
        'Participated in technical coding sessions, workshops, and problem-solving activities.',
        'Contributed to team-based programming projects and collaborative coding initiatives.'
      ]
    }
  ],
  education: [
    {
      degree: 'B.Sc. in Computer Science & Engineering',
      institution: 'IUBAT – International University of Business Agriculture and Technology',
      period: 'Jun 2022 – Mar 2026 (Exp.)',
      score: 'CGPA: 3.23 / 4.00'
    },
    {
      degree: 'Higher Secondary Certificate (HSC) — Science',
      institution: 'Birshreshtha Munshi Abdur Rouf Public College (Board: Dhaka)',
      period: 'Jun 2018 – Jan 2020',
      score: 'GPA: 5.00 / 5.00'
    },
    {
      degree: 'Secondary School Certificate (SSC) — Science',
      institution: 'Sakhipur PM Pilot Govt. School and College (Board: Dhaka)',
      period: 'Jan 2016 – Mar 2018',
      score: 'GPA: 5.00 / 5.00'
    }
  ],
  // ONLY Internship Certificate shown as requested!
  certificates: [
    {
      id: 'cert-ntier',
      category: 'Internship Certificate',
      title: 'Certificate of Internship — nTier Solutions Ltd',
      issuer: 'Mustafa Zuhair Ibn Yahya (CEO) · Issued June 01, 2026',
      date: '20 Feb 2026 – 23 May 2026',
      pdfUrl: '/certificates/ntier-internship.pdf',
      highlights: [
        'Worked on Django, Flask, and FastAPI web applications',
        'Built frontend & backend from scratch using Django and ReactJS',
        'Applied CORS security, audit logging, WBS estimation, and UI wireframing'
      ],
      summary:
        'Awarded in recognition of successfully completing the Web & Software Developer Internship at nTier Solutions Ltd, Uttara, Dhaka.'
    }
  ],
  galleryMoments: [
    {
      id: 'mom-1',
      tag: 'Python & Django',
      title: 'LocalHub — Next-Gen Gig Network',
      place: 'Full-Stack Marketplace',
      year: 'Featured',
      caption: 'Engineered with Python & Django to connect daily labor, online tech services, and local artisan shops.',
      tone: 'from-indigo-600 to-blue-800',
      imageUrl: '/projects/localhub.jpg'
    },
    {
      id: 'mom-2',
      tag: 'Python & Django',
      title: 'BookStore — B2C & C2C Ecosystem',
      place: 'IUBAT Student Platform',
      year: 'Featured',
      caption: 'Peer-to-peer book trading with 5,000+ catalog structure and Django admin approval workflow.',
      tone: 'from-emerald-600 to-teal-800',
      imageUrl: '/projects/bookstore.jpg'
    },
    {
      id: 'mom-3',
      tag: 'JavaScript',
      title: 'Rimado Paribahan — Ticket Platform',
      place: 'Interactive Booking UI',
      year: 'Featured',
      caption: 'Streamlined bus ticket booking interface with dynamic seat selection and fare calculation.',
      tone: 'from-blue-600 to-indigo-900',
      imageUrl: '/projects/rimado-paribahan.jpg'
    },
    {
      id: 'mom-4',
      tag: 'Frontend',
      title: 'Rimadoo Travel — Explore Your Travel',
      place: 'Travel Website',
      year: 'Featured',
      caption: 'Clean coastal travel discovery interface with destination filtering and responsive layout.',
      tone: 'from-teal-600 to-emerald-900',
      imageUrl: '/projects/travel-blog.jpg'
    }
  ],
  coCurricular: [
    {
      title: 'Musical Performance',
      detail: 'Served as a guitarist for department-specific events and university programs.'
    },
    {
      title: 'Event Coordination',
      detail: 'Actively involved in organizing and participating in university-wide technology festivals and cultural events.'
    }
  ],
  languages: ['English', 'Bengali (Native)'],
  references: [
    {
      name: 'Mustafa Zuhair Ibn Yahya',
      role: 'Chief Executive Officer, nTier Solutions Ltd',
      email: 'zuhair@ntiers.net',
      phone: '+880 1617-045453'
    },
    {
      name: 'Shahinur Alam',
      role: 'Assistant Professor & Coordinator, Dept. of CSE, IUBAT',
      email: 'shaheencse@iubat.edu',
      phone: '+880 1797-395860'
    }
  ]
};

/**
 * ============================================================================
 * 2. TECHNICAL SKILLS & EXPERTISE DATA
 * ============================================================================
 */
const SKILLS_DATA = [
  {
    id: 'python_django',
    name: 'Python, Django & FastAPI',
    category: 'Backend & APIs',
    level: 92,
    experience: 'ORM, MVT, Flask & FastAPI',
    summary: 'Built production web apps at nTier Solutions Ltd (Django, Flask, FastAPI, CORS, Audit logging) and full-stack platforms like LocalHub & BookStore.'
  },
  {
    id: 'react',
    name: 'React.js & JavaScript',
    category: 'Frontend',
    level: 90,
    experience: 'Components, Hooks & REST APIs',
    summary: 'Building responsive single-page applications, stateful UI flows, and API-connected frontends trained at Programming Hero.'
  },
  {
    id: 'html_css',
    name: 'HTML5, CSS3 & Tailwind',
    category: 'Frontend',
    level: 92,
    experience: 'Responsive UI & Figma',
    summary: 'Translating Figma designs into crisp, mobile-friendly interfaces for LocalHub, BookStore, Rimado Paribahan, B9A3, and Travel Blog.'
  },
  {
    id: 'node_express',
    name: 'Node.js & Express.js',
    category: 'Backend & APIs',
    level: 82,
    experience: 'REST APIs & Backend Servers',
    summary: 'Creating clean Express REST API routes, MongoDB connections, and Postman-tested backend endpoints.'
  },
  {
    id: 'csharp_dotnet',
    name: 'C# & ASP.NET Core',
    category: 'Backend & APIs',
    level: 80,
    experience: 'Object-Oriented Systems',
    summary: 'Strong foundation in C#, C/C++, Java, and ASP.NET Core for structured enterprise and desktop software architecture.'
  },
  {
    id: 'pytorch',
    name: 'PyTorch & Deep Learning',
    category: 'AI & Research',
    level: 86,
    experience: 'Hybrid Gabor CNN Thesis',
    summary: 'Implemented parametric Gabor convolutional branches, residual attention gating, and mixed-precision CIFAR-10 training pipelines.'
  },
  {
    id: 'databases',
    name: 'MongoDB, MySQL & SQLite',
    category: 'Database & DevOps',
    level: 86,
    experience: 'NoSQL & Relational Schemas',
    summary: 'Modeling MongoDB collections for Express backends alongside normalized MySQL/SQLite schemas for Django apps.'
  },
  {
    id: 'tooling',
    name: 'Git, GitHub, Postman & VS Code',
    category: 'Database & DevOps',
    level: 88,
    experience: 'Version Control & API Testing',
    summary: 'Daily workflow with Git/GitHub repositories, Postman API testing, Visual Studio, Vercel, and Render deployments.'
  }
];

/**
 * ============================================================================
 * 3. STRICT 5-PROJECT WHITELIST:
 *    ONLY LocalHub, BookStore, Rimado-Paribahan, B9A3, and Travel-Blog!
 * ============================================================================
 */
const ALLOWED_REPOS = [
  'localhub',
  'bookstore',
  'rimado-paribahan',
  'b9a3',
  'travel-blog'
];

const PROJECT_OVERRIDES = {
  localhub: {
    coverImage: '/projects/localhub.jpg',
    stackNote: 'Python · Django · SQLite/MySQL · Gig & Artisan Marketplace',
    description:
      'Next-generation gig & local economy network built with Python and Django—connecting daily labor, online tech services, and local artisan shops.'
  },
  bookstore: {
    coverImage: '/projects/bookstore.jpg',
    stackNote: 'Python · Django · B2C/C2C · Admin Approval Panel',
    description:
      'Hybrid B2C and C2C student book marketplace engineered with Python and Django—featuring catalog search, peer-to-peer trading, and admin quality control.'
  },
  'rimado-paribahan': {
    coverImage: '/projects/rimado-paribahan.jpg',
    stackNote: 'JavaScript · HTML5 · CSS3 · Bus Ticket Management',
    description:
      'End-to-end bus ticket booking web application with interactive seat selection, fare calculation, and digital ticket confirmation.'
  },
  b9a3: {
    coverImage: '/projects/b9a3.jpg',
    stackNote: 'HTML5 · CSS3 · Tailwind · Sports Storefront UI',
    description:
      'Responsive e-commerce product showcase featuring clean dark-mode product cards, ratings, and sports gear collections.'
  },
  'travel-blog': {
    coverImage: '/projects/travel-blog.jpg',
    stackNote: 'HTML5 · CSS3 · Responsive Travel Platform',
    description:
      'Travel discovery website ("Rimadoo Travel") with destination filters, curated tour packages, and responsive layout.'
  }
};

const FEATURED_CV_PROJECTS = [
  {
    id: 'cv-localhub',
    name: 'LocalHub',
    description: PROJECT_OVERRIDES.localhub.description,
    stackNote: PROJECT_OVERRIDES.localhub.stackNote,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['python', 'django', 'marketplace', 'fullstack'],
    html_url: 'https://github.com/rimadoo/LocalHub',
    homepage: '',
    coverImage: PROJECT_OVERRIDES.localhub.coverImage,
    coverTone: 'from-indigo-700 to-blue-900'
  },
  {
    id: 'cv-bookstore',
    name: 'BookStore',
    description: PROJECT_OVERRIDES.bookstore.description,
    stackNote: PROJECT_OVERRIDES.bookstore.stackNote,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['python', 'django', 'b2c-c2c', 'admin-panel'],
    html_url: 'https://github.com/rimadoo/BookStore',
    homepage: '',
    coverImage: PROJECT_OVERRIDES.bookstore.coverImage,
    coverTone: 'from-emerald-700 to-teal-900'
  },
  {
    id: 'cv-rimado-paribahan',
    name: 'Rimado-Paribahan',
    description: PROJECT_OVERRIDES['rimado-paribahan'].description,
    stackNote: PROJECT_OVERRIDES['rimado-paribahan'].stackNote,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['javascript', 'html', 'css', 'booking-system'],
    html_url: 'https://github.com/rimadoo/Rimado-Paribahan',
    homepage: '',
    coverImage: PROJECT_OVERRIDES['rimado-paribahan'].coverImage,
    coverTone: 'from-blue-700 to-indigo-900'
  },
  {
    id: 'cv-b9a3',
    name: 'B9A3',
    description: PROJECT_OVERRIDES.b9a3.description,
    stackNote: PROJECT_OVERRIDES.b9a3.stackNote,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['frontend', 'ecommerce', 'ui'],
    html_url: 'https://github.com/rimadoo/B9A3',
    homepage: '',
    coverImage: PROJECT_OVERRIDES.b9a3.coverImage,
    coverTone: 'from-slate-800 to-slate-950'
  },
  {
    id: 'cv-travel-blog',
    name: 'Travel-Blog',
    description: PROJECT_OVERRIDES['travel-blog'].description,
    stackNote: PROJECT_OVERRIDES['travel-blog'].stackNote,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['frontend', 'travel', 'responsive-ui'],
    html_url: 'https://github.com/rimadoo/Travel-Blog',
    homepage: '',
    coverImage: PROJECT_OVERRIDES['travel-blog'].coverImage,
    coverTone: 'from-teal-700 to-emerald-900'
  }
];

const CYCLING_ROLES = [
  'Python & Django Platforms',
  'React.js Web Apps',
  'Node.js & MongoDB APIs',
  'PyTorch Deep Learning'
];

function Tilt3D({ children, className = '', intensity = 6 }) {
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * intensity * 2;
    const rotateX = ((y / rect.height) - 0.5) * -intensity * 2;
    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 200ms ease-out', transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [blindCurtainActive, setBlindCurtainActive] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Pull-cord physics state
  const [cordPullY, setCordPullY] = useState(0);
  const [isDraggingCord, setIsDraggingCord] = useState(false);
  const dragStartY = useRef(0);
  const didDragPull = useRef(false);

  // Modals & Navigation
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [roleIndex, setRoleIndex] = useState(0);
  const [showCvModal, setShowCvModal] = useState(false);
  const [cvPdfSrc, setCvPdfSrc] = useState(PORTFOLIO_CONFIG.cvPdfUrl);
  const cvFileInputRef = useRef(null);
  const [activeCertModal, setActiveCertModal] = useState(null);
  const certFileInputRef = useRef(null);
  const [showCommandBar, setShowCommandBar] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');

  // Round Profile Photo
  const [avatarSrc, setAvatarSrc] = useState(PORTFOLIO_CONFIG.avatarUrl);
  const fileInputRef = useRef(null);

  // Skills Matrix state
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS_DATA[0]);

  // Thesis Experiment Lab active tab
  const [activeThesisTab, setActiveThesisTab] = useState(PORTFOLIO_CONFIG.thesis.outputs[0].id);

  // Polaroid Gallery Stack state
  const [galleryMode, setGalleryMode] = useState('stack');
  const [stackIndex, setStackIndex] = useState(0);
  const [lightboxMoment, setLightboxMoment] = useState(null);

  // Live GitHub + Projects Grid state (4 shown initially + View More for 5th)
  const [githubUser, setGithubUser] = useState(PORTFOLIO_CONFIG.githubUsername);
  const [inputUsername, setInputUsername] = useState(PORTFOLIO_CONFIG.githubUsername);
  const [projects, setProjects] = useState(FEATURED_CV_PROJECTS);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [apiError, setApiError] = useState('');
  const [usingLiveApi, setUsingLiveApi] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Contact form & toast state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandBar((prev) => !prev);
      } else if (e.key === 'Escape') {
        setShowCommandBar(false);
        setShowCvModal(false);
        setActiveCertModal(null);
        setLightboxMoment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const toggleThemeWithBlind = () => {
    setBlindCurtainActive(true);
    setTimeout(() => setIsDark((prev) => !prev), 180);
    setTimeout(() => setBlindCurtainActive(false), 520);
  };

  const handleCordPointerDown = (e) => {
    setIsDraggingCord(true);
    didDragPull.current = false;
    dragStartY.current = e.clientY;
    if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCordPointerMove = (e) => {
    if (!isDraggingCord) return;
    const delta = Math.max(0, Math.min(54, e.clientY - dragStartY.current));
    if (delta > 6) didDragPull.current = true;
    setCordPullY(delta);
  };

  const handleCordPointerUp = () => {
    if (!isDraggingCord) return;
    setIsDraggingCord(false);
    if (cordPullY >= 26 || !didDragPull.current) {
      setCordPullY(36);
      toggleThemeWithBlind();
      setTimeout(() => setCordPullY(0), 220);
    } else {
      setCordPullY(0);
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarSrc(URL.createObjectURL(file));
    triggerToast('Profile photo updated!');
  };

  const handleCvPdfUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvPdfSrc(URL.createObjectURL(file));
    triggerToast('Original CV PDF loaded in viewer!');
  };

  const handleCertPdfUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeCertModal) return;
    setActiveCertModal((prev) => ({ ...prev, pdfUrl: URL.createObjectURL(file) }));
    triggerToast('Certificate PDF loaded!');
  };

  // Sync GitHub repos, strictly keeping ONLY the 5 requested projects!
  const fetchGitHubProjects = async (usernameToFetch) => {
    const cleanName = (usernameToFetch || '').trim();
    if (!cleanName) {
      setProjects(FEATURED_CV_PROJECTS);
      setUsingLiveApi(false);
      setApiError('');
      return;
    }

    setLoadingRepos(true);
    setApiError('');

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanName)}/repos?sort=updated&per_page=25`
      );
      if (!response.ok) {
        if (response.status === 404) throw new Error(`GitHub user "${cleanName}" was not found.`);
        throw new Error(`GitHub API returned status ${response.status}.`);
      }

      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        setProjects(FEATURED_CV_PROJECTS);
        setUsingLiveApi(false);
      } else {
        const matched = data
          .filter((repo) => ALLOWED_REPOS.includes(repo.name.toLowerCase()))
          .map((repo) => {
            const key = repo.name.toLowerCase();
            const override = PROJECT_OVERRIDES[key];
            return {
              ...repo,
              coverImage: override?.coverImage || '',
              stackNote: override?.stackNote || `${repo.language || 'Web'} Repository`,
              description: override?.description || repo.description,
              coverTone:
                key === 'localhub'
                  ? 'from-indigo-700 to-blue-900'
                  : key === 'bookstore'
                  ? 'from-emerald-700 to-teal-900'
                  : key === 'rimado-paribahan'
                  ? 'from-blue-700 to-indigo-900'
                  : 'from-slate-800 to-slate-950'
            };
          });

        setProjects(matched.length > 0 ? matched : FEATURED_CV_PROJECTS);
        setUsingLiveApi(true);
        setGithubUser(cleanName);
        triggerToast(`Synced ${matched.length} featured repositories for @${cleanName}!`);
      }
    } catch (err) {
      setApiError(`${err.message || 'Could not reach GitHub API.'} Showing featured projects instead.`);
      setProjects(FEATURED_CV_PROJECTS);
      setUsingLiveApi(false);
    } finally {
      setLoadingRepos(false);
    }
  };

  useEffect(() => {
    if (PORTFOLIO_CONFIG.githubUsername) {
      fetchGitHubProjects(PORTFOLIO_CONFIG.githubUsername);
    }
  }, []);

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((skill) => skill.category === skillFilter);
  }, [skillFilter]);

  const filteredProjects = useMemo(() => {
    const orderMap = { localhub: 1, bookstore: 2, 'rimado-paribahan': 3, b9a3: 4, 'travel-blog': 5 };
    const sorted = [...projects].sort((a, b) => {
      const aLive = a.homepage && a.homepage.trim().length > 0 ? 1 : 0;
      const bLive = b.homepage && b.homepage.trim().length > 0 ? 1 : 0;
      if (aLive !== bLive) return bLive - aLive;
      return (orderMap[a.name.toLowerCase()] || 99) - (orderMap[b.name.toLowerCase()] || 99);
    });

    return sorted.filter((repo) => {
      if (!ALLOWED_REPOS.includes(repo.name.toLowerCase())) return false;
      const matchesSearch =
        !projectSearch.trim() ||
        repo.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
        (repo.description || '').toLowerCase().includes(projectSearch.toLowerCase());

      if (!matchesSearch) return false;
      if (projectFilter === 'Live Demo') return Boolean(repo.homepage && repo.homepage.trim().length > 0);
      if (projectFilter === 'Python') return repo.language === 'Python';
      if (projectFilter === 'JavaScript / TS') return repo.language === 'JavaScript' || repo.language === 'TypeScript';
      return true;
    });
  }, [projects, projectFilter, projectSearch]);

  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 4);

  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    setShowCommandBar(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = () => {
    const email = PORTFOLIO_CONFIG.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        // ignore
      }
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    triggerToast('Email address copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      triggerToast('Please fill in your name, email, and message.', 'error');
      return;
    }
    setFormStatus('sending');
    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message');
      setFormStatus('sent');
      triggerToast('Message saved to MongoDB! Thank you for reaching out.');
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 3000);
    } catch (err) {
      setFormStatus('idle');
      triggerToast(err.message || 'Could not reach backend server.', 'error');
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificate' },
    { id: 'gallery', label: 'Gallery' }
  ];

  const commandActions = useMemo(() => {
    const all = [
      { label: 'View Original CV (PDF)', hint: 'Open CV Modal', run: () => { setShowCommandBar(false); setShowCvModal(true); } },
      { label: "Let's Talk (Contact)", hint: '#contact', run: () => scrollToSection('contact') },
      { label: 'Switch Dark / Light Mode', hint: 'Window Blind', run: () => { setShowCommandBar(false); toggleThemeWithBlind(); } },
      { label: 'Copy Email Address', hint: PORTFOLIO_CONFIG.email, run: () => { setShowCommandBar(false); handleCopyEmail(); } },
      ...navItems.map((item) => ({
        label: `Jump to ${item.label}`,
        hint: `#${item.id}`,
        run: () => scrollToSection(item.id)
      }))
    ];
    if (!commandQuery.trim()) return all;
    return all.filter((a) => a.label.toLowerCase().includes(commandQuery.toLowerCase()));
  }, [commandQuery]);

  // Standard, cohesive colorful palette: Indigo/Blue + Emerald/Teal over Deep Slate / Crisp White
  const cardCls = isDark
    ? 'bg-slate-900/85 border-slate-800 shadow-lg shadow-black/25'
    : 'bg-white border-slate-200 shadow-sm';
  const subCardCls = isDark
    ? 'bg-slate-950/80 border-slate-800'
    : 'bg-slate-50 border-slate-200';
  const inputCls = isDark
    ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400';
  const mutedTextCls = isDark ? 'text-slate-400' : 'text-slate-600';
  const bodyTextCls = isDark ? 'text-slate-300' : 'text-slate-700';
  const headingTextCls = isDark ? 'text-white' : 'text-slate-900';

  const activePolaroid = PORTFOLIO_CONFIG.galleryMoments[stackIndex];
  const activeThesisOutput = PORTFOLIO_CONFIG.thesis.outputs.find((o) => o.id === activeThesisTab) || PORTFOLIO_CONFIG.thesis.outputs[0];

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-[#0b1120] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200'
          : 'bg-slate-50 text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-900'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Single Clean Upright Font Family (Plus Jakarta Sans + JetBrains Mono) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-mono-code { font-family: 'JetBrains Mono', monospace; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes blindSweep {
          0% { transform: scaleY(0); opacity: 0.92; }
          45% { transform: scaleY(1); opacity: 0.96; }
          100% { transform: scaleY(0); opacity: 0; transform-origin: bottom; }
        }
        .animate-fade-up { animation: fadeSlideUp 0.55s ease-out forwards; }
        .animate-float { animation: floatSlow 4s ease-in-out infinite; }
        .animate-blind-sweep {
          animation: blindSweep 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transform-origin: top;
        }
      `}</style>

      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Cohesive Indigo + Emerald Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl ${isDark ? 'bg-indigo-600/15' : 'bg-indigo-300/25'}`} />
        <div className={`absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl ${isDark ? 'bg-emerald-500/12' : 'bg-emerald-300/25'}`} />
      </div>

      {blindCurtainActive && (
        <div className={`fixed inset-0 z-50 pointer-events-none animate-blind-sweep ${isDark ? 'bg-slate-50/95' : 'bg-[#0b1120]/95'}`} />
      )}

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md animate-fade-up ${
            isDark ? 'bg-slate-900/95 border-slate-700 text-white' : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          )}
          <span className="text-sm">{toast.message}</span>
        </div>
      )}

      {/* Scroll-to-Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          aria-label="Back to top"
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 text-white shadow-lg hover:scale-110 transition-transform"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* QUICK COMMAND PALETTE MODAL (Ctrl + K) */}
      {showCommandBar && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className={`w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden animate-fade-up ${cardCls}`}>
            <div className={`flex items-center gap-2.5 px-4 py-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <Command className="w-4 h-4 text-indigo-500" />
              <input
                type="text"
                autoFocus
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Type a command (CV, Let's Talk, Projects, Gallery)..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
              <button type="button" onClick={() => setShowCommandBar(false)} className={`p-1 rounded-lg ${mutedTextCls}`}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {commandActions.map((act, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={act.run}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    isDark ? 'hover:bg-slate-800 text-slate-100' : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <span>{act.label}</span>
                  <span className={`text-xs font-mono-code ${mutedTextCls}`}>{act.hint}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ORIGINAL WORD-EXPORTED PDF CV MODAL */}
      {showCvModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-4xl h-[88vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden animate-fade-up ${cardCls}`}>
            <div className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-indigo-500" />
                <div>
                  <h3 className={`font-bold text-sm sm:text-base ${headingTextCls}`}>
                    Original CV — {PORTFOLIO_CONFIG.name}
                  </h3>
                  <p className={`text-xs ${mutedTextCls}`}>{PORTFOLIO_CONFIG.email} · {PORTFOLIO_CONFIG.phone}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => cvFileInputRef.current?.click()}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${subCardCls} ${bodyTextCls}`}
                >
                  <Upload className="w-3.5 h-3.5 text-indigo-500" />
                  Load PDF File
                </button>
                <input ref={cvFileInputRef} type="file" accept="application/pdf" onChange={handleCvPdfUpload} className="hidden" />

                {cvPdfSrc && (
                  <a
                    href={cvPdfSrc}
                    download="MD_REMADUL_ISLAM_CV.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                )}

                <button type="button" onClick={() => setShowCvModal(false)} className={`p-1.5 rounded-lg border ${subCardCls} ${mutedTextCls}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden p-4 flex flex-col">
              {cvPdfSrc ? (
                <iframe src={cvPdfSrc} title="MD Remadul Islam Original CV" className="w-full h-full rounded-xl border border-slate-700/40 bg-white" />
              ) : (
                <div className={`flex-1 rounded-xl border border-dashed flex flex-col items-center justify-center text-center p-8 space-y-4 ${subCardCls}`}>
                  <FileText className="w-12 h-12 text-indigo-500" />
                  <div className="max-w-md space-y-2">
                    <h4 className={`text-lg font-bold ${headingTextCls}`}>Original Word-PDF CV Viewer</h4>
                    <p className={`text-sm leading-relaxed ${mutedTextCls}`}>
                      In your downloaded VS Code bundle, <code className="text-indigo-400">MD_REMADUL_ISLAM_CV.pdf</code> is pre-placed in <code className="text-indigo-400">frontend/public/</code>. In this preview, click below to load your PDF directly:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cvFileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-lg hover:bg-indigo-500"
                  >
                    <Upload className="w-4 h-4" />
                    Select Your CV PDF
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE PDF VIEWER MODAL */}
      {activeCertModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-4xl h-[86vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden animate-fade-up ${cardCls}`}>
            <div className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="w-5 h-5 text-emerald-500" />
                <div>
                  <h3 className={`font-bold text-sm sm:text-base ${headingTextCls}`}>{activeCertModal.title}</h3>
                  <p className={`text-xs ${mutedTextCls}`}>{activeCertModal.issuer}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => certFileInputRef.current?.click()}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${subCardCls} ${bodyTextCls}`}
                >
                  <Upload className="w-3.5 h-3.5 text-emerald-500" />
                  Load Certificate PDF
                </button>
                <input ref={certFileInputRef} type="file" accept="application/pdf" onChange={handleCertPdfUpload} className="hidden" />

                {activeCertModal.pdfUrl && (
                  <a
                    href={activeCertModal.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                )}

                <button type="button" onClick={() => setActiveCertModal(null)} className={`p-1.5 rounded-lg border ${subCardCls} ${mutedTextCls}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden p-4 flex flex-col">
              {activeCertModal.pdfUrl ? (
                <iframe src={activeCertModal.pdfUrl} title={activeCertModal.title} className="w-full h-full rounded-xl border border-slate-700/40 bg-white" />
              ) : (
                <div className={`flex-1 rounded-xl border border-dashed flex flex-col items-center justify-center text-center p-8 space-y-4 ${subCardCls}`}>
                  <BadgeCheck className="w-12 h-12 text-emerald-500" />
                  <div className="max-w-md space-y-2">
                    <h4 className={`text-lg font-bold ${headingTextCls}`}>{activeCertModal.title}</h4>
                    <p className={`text-sm leading-relaxed ${mutedTextCls}`}>
                      Your nTier Internship Certificate PDF is pre-bundled in the VS Code zip under <code className="text-emerald-400">frontend/public/certificates/</code>. Click below to preview a PDF here:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => certFileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
                  >
                    <Upload className="w-4 h-4" />
                    Select Certificate PDF
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {lightboxMoment && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl border overflow-hidden shadow-2xl animate-fade-up ${cardCls}`}>
            <div className={`h-56 bg-gradient-to-br ${lightboxMoment.tone} p-6 flex flex-col justify-between text-white relative`}>
              {lightboxMoment.imageUrl && (
                <img src={lightboxMoment.imageUrl} alt={lightboxMoment.title} className="absolute inset-0 w-full h-full object-cover object-top" />
              )}
              <div className="relative z-10 flex justify-between items-center">
                <span className="text-xs px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md font-medium">
                  {lightboxMoment.tag} · {lightboxMoment.year}
                </span>
                <button type="button" onClick={() => setLightboxMoment(null)} className="p-1.5 rounded-full bg-black/55 hover:bg-black/75 text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative z-10 bg-black/50 backdrop-blur-sm p-3 rounded-xl">
                <h3 className="text-lg font-bold">{lightboxMoment.title}</h3>
                <p className="text-xs text-white/85">{lightboxMoment.place}</p>
              </div>
            </div>
            <div className="p-6">
              <p className={`text-sm leading-relaxed ${bodyTextCls}`}>{lightboxMoment.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* NAVIGATION BAR + SINGLE "LET'S TALK" BUTTON + HANGING PULL-CORD */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark ? 'border-slate-800/90 bg-[#0b1120]/85' : 'border-slate-200 bg-white/90'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between relative">
          <button type="button" onClick={() => scrollToSection('hero')} className="flex items-center gap-2.5 text-left group">
            <div className="px-2.5 h-9 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform font-mono-code text-xs font-bold text-white">
              {PORTFOLIO_CONFIG.monogram}
            </div>
            <div>
              <span className={`font-bold tracking-tight block leading-none text-sm ${headingTextCls}`}>{PORTFOLIO_CONFIG.shortName}</span>
              <span className="text-[11px] text-indigo-400 font-semibold">Software Engineer</span>
            </div>
          </button>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeSection === item.id
                    ? isDark
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-indigo-50 text-indigo-700'
                    : isDark
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 pr-10 sm:pr-12">
            <button
              type="button"
              onClick={() => setShowCommandBar(true)}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs transition-colors ${subCardCls} ${mutedTextCls} hover:border-indigo-400`}
              title="Quick Command Bar (Ctrl+K)"
            >
              <Command className="w-3.5 h-3.5 text-indigo-500" />
              <span className="font-mono-code">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white text-xs font-semibold shadow-md hover:brightness-110 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`xl:hidden p-2 rounded-lg transition-colors ${isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* HANGING WINDOW PULL-CORD TOGGLE */}
          <div
            onPointerDown={handleCordPointerDown}
            onPointerMove={handleCordPointerMove}
            onPointerUp={handleCordPointerUp}
            onPointerCancel={handleCordPointerUp}
            title="Pull down or click the rope to switch Dark & Light mode"
            className="absolute right-4 sm:right-6 top-0 z-50 flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none group"
          >
            <div className={`w-3 h-1.5 rounded-b-full ${isDark ? 'bg-slate-600' : 'bg-slate-400'}`} />
            <div
              className={`w-0.5 transition-all ${isDraggingCord ? 'duration-0' : 'duration-300 ease-out'} ${isDark ? 'bg-indigo-300/80' : 'bg-indigo-500'}`}
              style={{ height: `${36 + cordPullY}px` }}
            />
            <div
              className={`w-7 h-7 rounded-full border-2 shadow-lg flex items-center justify-center transition-transform group-hover:scale-110 ${
                isDark ? 'bg-slate-900 border-indigo-400 text-amber-300' : 'bg-white border-indigo-600 text-indigo-600'
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </div>
            <span
              className={`mt-1 text-[9px] font-mono-code tracking-tight px-1.5 py-0.5 rounded opacity-85 ${
                isDark ? 'bg-slate-900 text-indigo-300 border border-slate-700' : 'bg-white text-indigo-700 border border-slate-200'
              }`}
            >
              PULL
            </span>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`xl:hidden border-t px-4 py-3 space-y-1 ${isDark ? 'border-slate-800 bg-[#0b1120]/95' : 'border-slate-200 bg-white/95'}`}>
            {[...navItems, { id: 'contact', label: "Let's Talk" }].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isDark ? 'text-slate-200 hover:bg-slate-800 hover:text-indigo-300' : 'text-slate-700 hover:bg-slate-100 hover:text-indigo-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-20 space-y-24">
        {/* =================================================================
            SECTION 1: HERO ("BUILDING ...") + REAL ROUND PHOTO + OUTER SOFTWARE ENGINEER BADGE
        ================================================================= */}
        <section id="hero" className="pt-14 sm:pt-20 animate-fade-up space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${
                  isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {PORTFOLIO_CONFIG.location} · B.Sc. CSE @ IUBAT
              </div>

              <div className="space-y-2">
                <p className="text-sm font-mono-code text-indigo-400 font-semibold">Hi, I&apos;m {PORTFOLIO_CONFIG.name}</p>
                <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${headingTextCls}`}>
                  Building{' '}
                  <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    {CYCLING_ROLES[roleIndex]}
                  </span>
                </h1>
              </div>

              <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${bodyTextCls}`}>
                {PORTFOLIO_CONFIG.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  View Projects
                </button>

                <button
                  type="button"
                  onClick={() => setShowCvModal(true)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-semibold text-sm transition-all ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white hover:border-indigo-400' : 'bg-white border-slate-300 text-slate-800 hover:border-indigo-500'
                  }`}
                >
                  <FileText className="w-4 h-4 text-indigo-500" />
                  View Original CV
                </button>

                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-all ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-emerald-400' : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
                  }`}
                >
                  <Github className="w-4 h-4 text-emerald-500" />
                  GitHub
                </a>

                <a
                  href={PORTFOLIO_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-all ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-blue-400' : 'bg-white border-slate-200 text-slate-800 hover:border-blue-500'
                  }`}
                >
                  <Linkedin className="w-4 h-4 text-blue-500" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right Column: Round Profile Photo with "Software Engineer" outer badge */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6">
              <Tilt3D intensity={10}>
                <div className="relative group pb-4">
                  <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500 via-blue-500 to-emerald-400 shadow-2xl shadow-indigo-500/20">
                    <div className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center relative ${isDark ? 'bg-[#0b1120]' : 'bg-white'}`}>
                      {avatarSrc ? (
                        <img src={avatarSrc} alt={PORTFOLIO_CONFIG.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-4">
                          <span className="text-3xl font-mono-code font-bold text-indigo-400">{PORTFOLIO_CONFIG.monogram}</span>
                          <span className={`text-[11px] mt-1 ${mutedTextCls}`}>Add profile.jpg</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white text-xs font-medium"
                      >
                        <Camera className="w-5 h-5 text-emerald-300" />
                        <span>Change Photo</span>
                      </button>
                      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                    </div>
                  </div>

                  {/* Outer Circle Badge: Software Engineer */}
                  <div className="absolute -bottom-0 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 text-white text-xs font-bold tracking-wide shadow-lg border-2 border-white/20 whitespace-nowrap">
                    Software Engineer
                  </div>
                </div>
              </Tilt3D>

              <Tilt3D intensity={5} className="w-full">
                <div className={`w-full rounded-2xl border p-5 backdrop-blur-md space-y-2.5 shadow-xl ${cardCls}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code text-indigo-400">remadul.stack</span>
                    <span className={`text-[11px] ${mutedTextCls}`}>Pull top-right rope for {isDark ? 'Light' : 'Dark'} mode</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                      <Server className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                      <p className={`text-xs font-semibold ${headingTextCls}`}>Django / API</p>
                    </div>
                    <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                      <Layout className="w-4 h-4 text-indigo-500 mx-auto mb-1" />
                      <p className={`text-xs font-semibold ${headingTextCls}`}>React + Node</p>
                    </div>
                    <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                      <FlaskConical className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                      <p className={`text-xs font-semibold ${headingTextCls}`}>PyTorch AI</p>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTFOLIO_CONFIG.quickStats.map((st) => (
              <div key={st.label} className={`rounded-2xl border p-4 text-center ${cardCls}`}>
                <p className={`text-xs uppercase tracking-wider font-semibold ${mutedTextCls}`}>{st.label}</p>
                <p className="text-base sm:text-lg font-bold bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent mt-1">
                  {st.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            SECTION 2: DETAILED ABOUT ME (NO "HUMAN" WORDING)
        ================================================================= */}
        <section id="about" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
            <Code2 className="w-4 h-4" />
            <span>About Me</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-4 ${cardCls}`}>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                {PORTFOLIO_CONFIG.about.headline}
              </h2>
              {PORTFOLIO_CONFIG.about.paragraphs.map((text, idx) => (
                <p key={idx} className={`leading-relaxed text-sm sm:text-base ${bodyTextCls}`}>
                  {text}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {PORTFOLIO_CONFIG.about.highlights.map((item) => (
                <Tilt3D key={item.label} intensity={6}>
                  <div className={`h-full rounded-2xl border p-5 relative overflow-hidden ${cardCls}`}>
                    <div className="h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 mb-3" />
                    <p className={`text-xs uppercase tracking-wider font-semibold ${mutedTextCls}`}>{item.label}</p>
                    <p className={`text-sm sm:text-base font-bold mt-1 ${headingTextCls}`}>{item.value}</p>
                  </div>
                </Tilt3D>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3: AI & RESEARCH WORK — HYBRID GABOR CNN EXPERIMENT LAB
        ================================================================= */}
        <section id="research" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
            <FlaskConical className="w-4 h-4" />
            <span>AI &amp; Research Work · Experimental Outputs</span>
          </div>

          <div className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${cardCls}`}>
            <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-5 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="space-y-2">
                <h2 className={`text-xl sm:text-2xl font-bold ${headingTextCls}`}>
                  {PORTFOLIO_CONFIG.thesis.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_CONFIG.thesis.stack.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                        isDark ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25' : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className={`px-4 py-2.5 rounded-xl border text-center ${subCardCls}`}>
                  <p className={`text-[11px] uppercase ${mutedTextCls}`}>Hybrid Acc</p>
                  <p className="text-lg font-bold text-emerald-500">{PORTFOLIO_CONFIG.thesis.accuracy}</p>
                </div>
                <div className={`px-4 py-2.5 rounded-xl border text-center ${subCardCls}`}>
                  <p className={`text-[11px] uppercase ${mutedTextCls}`}>Baseline Acc</p>
                  <p className={`text-lg font-bold ${headingTextCls}`}>{PORTFOLIO_CONFIG.thesis.baselineAcc}</p>
                </div>
                <div className={`px-4 py-2.5 rounded-xl border text-center ${subCardCls}`}>
                  <p className={`text-[11px] uppercase ${mutedTextCls}`}>Gain</p>
                  <p className="text-lg font-bold text-indigo-400">{PORTFOLIO_CONFIG.thesis.gain}</p>
                </div>
              </div>
            </div>

            <ul className="grid sm:grid-cols-2 gap-4">
              {PORTFOLIO_CONFIG.thesis.bullets.map((bullet, i) => (
                <li key={i} className={`p-4 rounded-xl border text-sm leading-relaxed flex gap-3 ${subCardCls} ${bodyTextCls}`}>
                  <span className="text-indigo-400 font-mono-code text-xs mt-0.5 font-bold">0{i + 1}</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* PyTorch Experiment Outputs Viewer */}
            <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${subCardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-500">
                  <BarChart3 className="w-4 h-4" />
                  <span>PyTorch Experiment Outputs</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_CONFIG.thesis.outputs.map((out) => (
                    <button
                      key={out.id}
                      type="button"
                      onClick={() => setActiveThesisTab(out.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        activeThesisTab === out.id
                          ? 'bg-gradient-to-r from-indigo-600 to-emerald-500 text-white shadow'
                          : isDark
                          ? 'bg-slate-900 text-slate-300 hover:text-white'
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}
                    >
                      {out.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-700/30 bg-white">
                <img src={activeThesisOutput.image} alt={activeThesisOutput.label} className="w-full max-h-80 object-contain mx-auto" />
              </div>
              <p className={`text-xs sm:text-sm ${mutedTextCls}`}>{activeThesisOutput.caption}</p>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: TECHNICAL SKILLS & EXPERTISE (NO "3D SKILLS" TEXT)
        ================================================================= */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold mb-1">
                <Cpu className="w-4 h-4" />
                <span>Technical Expertise</span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                Technical Skills &amp; Stack
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Frontend', 'Backend & APIs', 'AI & Research', 'Database & DevOps'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkillFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    skillFilter === cat
                      ? 'bg-gradient-to-r from-indigo-600 to-emerald-500 text-white shadow'
                      : `${subCardCls} ${mutedTextCls}`
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? isDark
                          ? 'bg-slate-900 border-indigo-500 shadow-lg shadow-indigo-500/10'
                          : 'bg-indigo-50/70 border-indigo-500 shadow-md'
                        : `${cardCls} hover:border-indigo-500/40`
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-semibold text-sm ${headingTextCls}`}>{skill.name}</span>
                      <span className="text-xs font-mono-code text-emerald-500 font-semibold">{skill.level}%</span>
                    </div>
                    <div className={`w-full h-1.5 rounded-full overflow-hidden mb-2.5 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <p className={`text-xs ${mutedTextCls}`}>{skill.experience}</p>
                  </button>
                );
              })}
            </div>

            <div className={`lg:col-span-5 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${isDark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-700'}`}>
                  {selectedSkill.category}
                </span>
                <span className={`text-xs font-mono-code ${mutedTextCls}`}>Proficiency: {selectedSkill.level}%</span>
              </div>
              <h3 className={`text-xl font-bold ${headingTextCls}`}>{selectedSkill.name}</h3>
              <p className={`text-sm leading-relaxed ${bodyTextCls}`}>{selectedSkill.summary}</p>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 5: PROJECTS SHOWCASE (STRICTLY ONLY THE 5 SELECTED REPOS)
        ================================================================= */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-1">
                <Layers className="w-4 h-4" />
                <span>Featured Repositories</span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                Projects Showcase
              </h2>
            </div>

            <a
              href={PORTFOLIO_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white shadow self-start md:self-auto"
            >
              <Github className="w-3.5 h-3.5" />
              All Repos (@{PORTFOLIO_CONFIG.githubUsername})
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className={`rounded-2xl border p-4 sm:p-5 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between ${cardCls}`}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchGitHubProjects(inputUsername);
              }}
              className="flex flex-col sm:flex-row gap-2.5 flex-1"
            >
              <div className="relative flex-1 max-w-md">
                <Github className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedTextCls}`} />
                <input
                  type="text"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  placeholder="GitHub username (e.g. rimadoo)"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputCls}`}
                />
              </div>
              <button
                type="submit"
                disabled={loadingRepos}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-500 disabled:opacity-60 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${loadingRepos ? 'animate-spin' : ''}`} />
                {loadingRepos ? 'Syncing...' : 'Sync GitHub'}
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedTextCls}`} />
                <input
                  type="text"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  placeholder="Filter repos..."
                  className={`pl-8 pr-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 w-36 sm:w-44 ${inputCls}`}
                />
              </div>

              {['All', 'Python', 'JavaScript / TS', 'Live Demo'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setProjectFilter(tab)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors border ${
                    projectFilter === tab
                      ? 'bg-gradient-to-r from-indigo-600 to-emerald-500 text-white border-transparent'
                      : `${subCardCls} ${mutedTextCls}`
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {apiError && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-sm text-amber-500 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          {usingLiveApi && (
            <p className="text-xs text-emerald-500 flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Synced with live GitHub API for @{githubUser}
            </p>
          )}

          {loadingRepos ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className={`h-80 rounded-2xl border p-6 animate-pulse flex flex-col justify-between ${cardCls}`}>
                  <div className={`h-44 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
                  <div className={`h-4 w-2/3 rounded ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
                </div>
              ))}
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className={`rounded-2xl border p-10 text-center space-y-2 ${cardCls}`}>
              <p className={`font-medium ${headingTextCls}`}>No matching projects found.</p>
              <p className={`text-xs ${mutedTextCls}`}>Try clearing your search filter or switching back to &quot;All&quot;.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-7">
                {visibleProjects.map((repo) => {
                  const hasLive = Boolean(repo.homepage && repo.homepage.trim() !== '');
                  return (
                    <Tilt3D key={repo.id} intensity={5}>
                      <article className={`h-full group rounded-2xl border hover:border-indigo-400/60 overflow-hidden flex flex-col justify-between transition-all shadow-lg ${cardCls}`}>
                        {/* 1ST: REAL SCREENSHOT PHOTO */}
                        <div className={`h-52 sm:h-56 relative overflow-hidden bg-gradient-to-br ${repo.coverTone || 'from-slate-800 to-slate-900'}`}>
                          {repo.coverImage ? (
                            <img
                              src={repo.coverImage}
                              alt={`${repo.name} screenshot`}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full p-6 flex flex-col justify-end">
                              <p className="text-white font-bold text-2xl">{repo.name}</p>
                              <p className="text-xs text-white/75 font-mono-code mt-1">{repo.stackNote}</p>
                            </div>
                          )}

                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            {hasLive ? (
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500 text-white shadow">
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                Live Project
                              </span>
                            ) : (
                              <span className="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-sm">
                                {repo.language || 'Project'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* 2ND: PROJECT DETAILS */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className={`font-bold text-xl group-hover:text-indigo-400 transition-colors ${headingTextCls}`}>
                                {repo.name}
                              </h3>
                              {repo.language === 'Python' && (
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                                  Python / Django
                                </span>
                              )}
                            </div>

                            {repo.stackNote && (
                              <p className="text-xs font-mono-code text-indigo-400 font-semibold">{repo.stackNote}</p>
                            )}

                            <p className={`text-sm leading-relaxed ${mutedTextCls}`}>
                              {repo.description || 'Full-stack software repository hosted on GitHub.'}
                            </p>

                            {Array.isArray(repo.topics) && repo.topics.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {repo.topics.slice(0, 4).map((topic) => (
                                  <span
                                    key={topic}
                                    className={`text-[11px] px-2 py-0.5 rounded-md font-medium ${
                                      isDark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-800'
                                    }`}
                                  >
                                    #{topic}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className={`pt-4 border-t flex items-center justify-between gap-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                            <div className={`flex items-center gap-3 text-xs ${mutedTextCls}`}>
                              <span className="inline-flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-amber-500" />
                                {repo.stargazers_count ?? 0}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <GitFork className="w-3.5 h-3.5" />
                                {repo.forks_count ?? 0}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <a
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                  isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                                }`}
                              >
                                <Github className="w-3.5 h-3.5" />
                                Source Code
                              </a>

                              {hasLive && (
                                <a
                                  href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors"
                                >
                                  <Globe className="w-3.5 h-3.5" />
                                  Live Demo
                                  <ArrowUpRight className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    </Tilt3D>
                  );
                })}
              </div>

              {filteredProjects.length > 4 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllProjects((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${cardCls} ${headingTextCls} hover:border-indigo-400`}
                  >
                    {showAllProjects ? (
                      <>
                        <ChevronUp className="w-4 h-4 text-indigo-500" />
                        Show Fewer Projects
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 text-indigo-500" />
                        View More Projects ({filteredProjects.length - 4} more)
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* =================================================================
            SECTION 6: CERTIFICATE (ONLY INTERNSHIP CERTIFICATE SHOWN)
        ================================================================= */}
        <section id="certificates" className="scroll-mt-24 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 text-sm font-semibold mb-1">
              <BadgeCheck className="w-4 h-4" />
              <span>Verified Credential</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
              Internship Certificate
            </h2>
          </div>

          {PORTFOLIO_CONFIG.certificates.map((cert) => (
            <div key={cert.id} className={`rounded-2xl border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${cardCls}`}>
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${isDark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-100 text-emerald-800'}`}>
                    {cert.category}
                  </span>
                  <span className={`text-xs font-mono-code ${mutedTextCls}`}>{cert.date}</span>
                </div>
                <h3 className={`text-xl font-bold ${headingTextCls}`}>{cert.title}</h3>
                <p className="text-xs font-semibold text-indigo-400">{cert.issuer}</p>
                <p className={`text-sm leading-relaxed ${bodyTextCls}`}>{cert.summary}</p>
                <ul className={`grid sm:grid-cols-3 gap-2 pt-1 text-xs ${mutedTextCls}`}>
                  {cert.highlights.map((h, i) => (
                    <li key={i} className={`p-2.5 rounded-lg border ${subCardCls}`}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveCertModal(cert)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white text-sm font-semibold shadow-lg hover:brightness-110 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  View Certificate PDF
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* =================================================================
            SECTION 7: INTERACTIVE POLAROID GALLERY
        ================================================================= */}
        <section id="gallery" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold mb-1">
                <ImageIcon className="w-4 h-4" />
                <span>Moments &amp; Highlights</span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                Interactive Polaroid Gallery
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGalleryMode('stack')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  galleryMode === 'stack' ? 'bg-indigo-600 text-white border-indigo-600' : `${cardCls} ${mutedTextCls}`
                }`}
              >
                Polaroid Stack
              </button>
              <button
                type="button"
                onClick={() => setGalleryMode('grid')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  galleryMode === 'grid' ? 'bg-indigo-600 text-white border-indigo-600' : `${cardCls} ${mutedTextCls}`
                }`}
              >
                Grid View
              </button>
            </div>
          </div>

          {galleryMode === 'stack' ? (
            <div className={`rounded-2xl border p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center ${cardCls}`}>
              <div className="lg:col-span-6 flex flex-col items-center">
                <div
                  onClick={() => setStackIndex((prev) => (prev + 1) % PORTFOLIO_CONFIG.galleryMoments.length)}
                  className="relative w-72 sm:w-80 h-80 cursor-pointer group select-none"
                  title="Click to deal next Polaroid moment"
                >
                  <div className={`absolute inset-0 rounded-2xl border p-3 rotate-6 translate-x-3 translate-y-2 transition-transform group-hover:rotate-12 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-200 border-slate-300'}`} />
                  <div className={`absolute inset-0 rounded-2xl border p-3 -rotate-3 -translate-x-2 translate-y-1 transition-transform group-hover:-rotate-6 ${isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-slate-100 border-slate-300'}`} />

                  <div className={`relative h-full rounded-2xl border p-3.5 shadow-2xl flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-2 ${isDark ? 'bg-slate-950 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className={`h-48 rounded-xl bg-gradient-to-br ${activePolaroid.tone} p-4 flex flex-col justify-between text-white overflow-hidden relative`}>
                      {activePolaroid.imageUrl && (
                        <img src={activePolaroid.imageUrl} alt={activePolaroid.title} className="absolute inset-0 w-full h-full object-cover object-top" />
                      )}
                      <span className="relative z-10 text-[11px] px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm self-start font-medium">
                        {activePolaroid.tag} · {activePolaroid.year}
                      </span>
                      <div className="relative z-10 bg-black/50 backdrop-blur-sm p-2.5 rounded-lg">
                        <p className="text-sm font-bold leading-snug">{activePolaroid.title}</p>
                        <p className="text-[11px] text-white/85">{activePolaroid.place}</p>
                      </div>
                    </div>

                    <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-2">
                      <p className={`text-xs font-mono-code ${mutedTextCls}`}>
                        Card {stackIndex + 1} / {PORTFOLIO_CONFIG.galleryMoments.length}
                      </p>
                      <span className="text-xs text-indigo-400 font-semibold">Click card to deal next</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${isDark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-800'}`}>
                  {activePolaroid.tag} · {activePolaroid.year}
                </span>
                <h3 className={`text-2xl font-bold ${headingTextCls}`}>{activePolaroid.title}</h3>
                <p className={`text-sm leading-relaxed ${bodyTextCls}`}>{activePolaroid.caption}</p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStackIndex((prev) => (prev + 1) % PORTFOLIO_CONFIG.galleryMoments.length)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white text-xs font-semibold shadow"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Deal Next Moment
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxMoment(activePolaroid)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold ${subCardCls} ${bodyTextCls}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-500" />
                    Inspect Full Card
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PORTFOLIO_CONFIG.galleryMoments.map((mom) => (
                <button
                  key={mom.id}
                  type="button"
                  onClick={() => setLightboxMoment(mom)}
                  className={`text-left rounded-2xl border overflow-hidden hover:-translate-y-1 transition-all ${cardCls}`}
                >
                  <div className={`h-36 bg-gradient-to-br ${mom.tone} p-3 flex flex-col justify-between text-white relative overflow-hidden`}>
                    {mom.imageUrl && (
                      <img src={mom.imageUrl} alt={mom.title} className="absolute inset-0 w-full h-full object-cover object-top" />
                    )}
                    <span className="relative z-10 text-[11px] px-2 py-0.5 rounded-full bg-black/55 self-start">{mom.tag}</span>
                    <p className="relative z-10 font-bold text-xs bg-black/50 backdrop-blur-sm p-1.5 rounded-md">{mom.title}</p>
                  </div>
                  <div className="p-4">
                    <p className={`text-xs line-clamp-2 ${mutedTextCls}`}>{mom.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* =================================================================
            SECTION 8: EXPERIENCE, EDUCATION & REFERENCES
        ================================================================= */}
        <section id="experience" className="scroll-mt-24 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
                <Briefcase className="w-4 h-4" />
                <span>Experience &amp; Training</span>
              </div>
              <h2 className={`text-2xl font-bold ${headingTextCls}`}>Professional Journey</h2>

              <div className="space-y-4">
                {PORTFOLIO_CONFIG.experience.map((exp, idx) => (
                  <div key={idx} className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${cardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${isDark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-800'}`}>
                        {exp.type}
                      </span>
                      <span className={`text-xs ${mutedTextCls}`}>{exp.period}</span>
                    </div>
                    <div>
                      <h3 className={`text-base font-bold ${headingTextCls}`}>{exp.title}</h3>
                      <p className={`text-xs mt-0.5 ${mutedTextCls}`}>{exp.org}</p>
                    </div>
                    <ul className={`space-y-1.5 text-sm list-disc list-inside ${bodyTextCls}`}>
                      {exp.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-emerald-500 text-sm font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Background</span>
              </div>
              <h2 className={`text-2xl font-bold ${headingTextCls}`}>Education</h2>

              <div className="space-y-4">
                {PORTFOLIO_CONFIG.education.map((edu, idx) => (
                  <div key={idx} className={`rounded-2xl border p-5 space-y-1.5 ${cardCls}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-code text-indigo-400">{edu.period}</span>
                      <span className="text-xs font-bold text-emerald-500">{edu.score}</span>
                    </div>
                    <h3 className={`text-sm font-bold ${headingTextCls}`}>{edu.degree}</h3>
                    <p className={`text-xs ${mutedTextCls}`}>{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
                <div className={`flex items-center gap-2 text-sm font-semibold ${headingTextCls}`}>
                  <Languages className="w-4 h-4 text-indigo-400" />
                  <span>Languages</span>
                </div>
                <div className="flex gap-2">
                  {PORTFOLIO_CONFIG.languages.map((lang) => (
                    <span key={lang} className={`text-xs px-3 py-1 rounded-full border ${subCardCls} ${bodyTextCls}`}>
                      {lang}
                    </span>
                  ))}
                </div>
                <div className={`pt-3 border-t space-y-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                  <p className={`text-xs font-semibold flex items-center gap-1.5 ${bodyTextCls}`}>
                    <Music className="w-3.5 h-3.5 text-emerald-500" />
                    Co-Curricular Activities
                  </p>
                  {PORTFOLIO_CONFIG.coCurricular.map((c, idx) => (
                    <p key={idx} className={`text-xs leading-relaxed ${mutedTextCls}`}>
                      <strong className={headingTextCls}>{c.title}:</strong> {c.detail}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border p-6 space-y-4 ${cardCls}`}>
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
              <Users className="w-4 h-4" />
              <span>References</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {PORTFOLIO_CONFIG.references.map((ref, idx) => (
                <div key={idx} className={`p-4 rounded-xl border space-y-1 ${subCardCls}`}>
                  <p className={`text-sm font-bold ${headingTextCls}`}>{ref.name}</p>
                  <p className={`text-xs ${mutedTextCls}`}>{ref.role}</p>
                  <p className="text-xs text-indigo-400 font-mono-code">{ref.email} · {ref.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 9: CONTACT FORM & SOCIAL LINKS
        ================================================================= */}
        <section id="contact" className="scroll-mt-24 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold mb-1">
              <MessageSquare className="w-4 h-4" />
              <span>Contact</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
              Start a Conversation
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className={`lg:col-span-5 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <p className={`text-sm leading-relaxed ${bodyTextCls}`}>
                Open to software engineering roles, Python/Django &amp; React projects, and AI research collaborations. Reach out directly below.
              </p>

              <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${subCardCls}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className={`text-sm truncate ${bodyTextCls}`}>{PORTFOLIO_CONFIG.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs shrink-0 transition-colors ${
                    isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                  }`}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className={`p-3.5 rounded-xl border flex items-center gap-2.5 ${subCardCls}`}>
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className={`text-sm ${bodyTextCls}`}>{PORTFOLIO_CONFIG.phone}</span>
              </div>

              <div className={`p-3.5 rounded-xl border flex items-center gap-2.5 ${subCardCls}`}>
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                <span className={`text-sm ${bodyTextCls}`}>{PORTFOLIO_CONFIG.location}</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hover:border-emerald-400 text-sm font-semibold transition-colors ${subCardCls} ${bodyTextCls}`}
                >
                  <Github className="w-4 h-4 text-emerald-500" />
                  GitHub
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hover:border-blue-400 text-sm font-semibold transition-colors ${subCardCls} ${bodyTextCls}`}
                >
                  <Linkedin className="w-4 h-4 text-blue-500" />
                  LinkedIn
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className={`lg:col-span-7 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${mutedTextCls}`}>Your Name</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputCls}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${mutedTextCls}`}>Email Address</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputCls}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${mutedTextCls}`}>Subject</label>
                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  placeholder="Project collaboration or software engineering role"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputCls}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${mutedTextCls}`}>Message</label>
                <textarea
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell me about what you're building..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 resize-none ${inputCls}`}
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white font-semibold text-sm hover:brightness-110 disabled:opacity-60 transition-all shadow-md"
              >
                {formStatus === 'sent' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Message Saved
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* CLEAN FOOTER (NO NAVIGATION LINKS) */}
      <footer className={`border-t transition-colors duration-300 ${isDark ? 'border-slate-800/80 bg-slate-950' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-indigo-600 to-emerald-500 font-mono-code text-xs font-bold text-white">
                {PORTFOLIO_CONFIG.monogram}
              </span>
              <span className={`font-bold ${headingTextCls}`}>{PORTFOLIO_CONFIG.name}</span>
            </div>
            <p className={`text-sm max-w-md ${mutedTextCls}`}>
              Full-Stack Software Engineer (Python/Django, React, Node.js) &amp; AI Researcher · Dhaka, Bangladesh
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Software &amp; AI Engineering Roles
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className={`text-sm space-y-1 ${mutedTextCls}`}>
              <p className="font-mono-code text-xs text-indigo-400">{PORTFOLIO_CONFIG.email}</p>
              <p className="text-xs">{PORTFOLIO_CONFIG.phone}</p>
            </div>
            <div className="flex gap-2">
              <a
                href={PORTFOLIO_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl border hover:border-emerald-400 transition-colors ${subCardCls} ${bodyTextCls}`}
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 text-emerald-500" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl border hover:border-blue-400 transition-colors ${subCardCls} ${bodyTextCls}`}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
              </a>
            </div>
          </div>
        </div>

        <div className={`border-t py-4 text-center text-xs ${isDark ? 'border-slate-900 text-slate-500' : 'border-slate-200 text-slate-500'}`}>
          {PORTFOLIO_CONFIG.monogram} © {new Date().getFullYear()} {PORTFOLIO_CONFIG.shortName} · Built with React.js, Django, Express &amp; MongoDB
        </div>
      </footer>
    </div>
  );
}
