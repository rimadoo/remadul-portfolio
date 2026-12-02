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
  Sparkles,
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
  Info,
  CheckCircle2,
  AlertCircle,
  Zap,
  Layout,
  GraduationCap,
  Briefcase,
  FlaskConical,
  Award,
  Music,
  Users,
  Languages,
  Sun,
  Moon,
  Camera
} from 'lucide-react';

/**
 * ============================================================================
 * 1. CENTRAL PORTFOLIO CONFIGURATION (MD REMADUL ISLAM)
 * Edit avatarUrl (e.g. '/profile.jpg') or any personal field here.
 * ============================================================================
 */
const PORTFOLIO_CONFIG = {
  monogram: '<RI/>',
  name: 'MD REMADUL ISLAM',
  shortName: 'Remadul Islam',
  avatarUrl: '', // Put your photo path (e.g. '/profile.jpg') when running in VS Code
  role: 'Software Engineer · Full-Stack Developer · AI Researcher',
  tagline:
    'Versatile Software Engineer building full-stack web applications with React.js, Python (Django), Node.js, and C#, alongside deep learning architectures in PyTorch.',
  location: 'Dhaka 1230, Bangladesh',
  phone: '+880 1708-750154',
  email: 'remadahmed54@gmail.com',
  githubUsername: 'rimadoo',
  socials: {
    github: 'https://github.com/rimadoo',
    linkedin: 'https://www.linkedin.com/in/md-remadul-islam-582414399/'
  },
  about: {
    headline: 'Bridging clean full-stack engineering with applied deep learning.',
    paragraphs: [
      'I am a Computer Science & Engineering undergraduate at IUBAT (expected March 2026) with hands-on industry experience from my Web & Software Developer Internship at nTier Solutions Ltd, where I built real-world web components and backend architectures using Python and Django.',
      'Across web and desktop ecosystems, I work comfortably with React.js, JavaScript, Node.js, Express, MongoDB, C# / ASP.NET Core, and relational databases (MySQL, SQLite). On the research side, my B.Sc. thesis explores a Hybrid Gabor CNN in PyTorch, achieving 85.89% test accuracy on CIFAR-10 (+1.04 percentage points over an architecturally matched baseline).'
    ],
    highlights: [
      { label: 'Frontend', value: 'React.js, JS, Tailwind' },
      { label: 'Backend', value: 'Node/Express, Django, C#' },
      { label: 'Database', value: 'MongoDB, MySQL, SQLite' },
      { label: 'AI Research', value: 'PyTorch & Hybrid CNNs' }
    ]
  },
  thesis: {
    title: 'Hybrid Gabor CNN — Deep Learning Research Project (Thesis)',
    stack: ['Python', 'PyTorch', 'CIFAR-10', 'Mixed-Precision'],
    accuracy: '85.89%',
    gain: '+1.04 pp',
    bullets: [
      'Integrated a learnable parametric Gabor convolutional branch with a conventional CNN stem in PyTorch.',
      'Designed a residual Gabor-guided attention mechanism using depthwise filter layers initialized as an identity mapping to optimize low-resolution feature gating.',
      'Managed CIFAR-10 preprocessing pipelines, augmentations, and automated mixed-precision training schedules.',
      'Achieved a 1.04 percentage point increase in test accuracy (85.89%) over an architecturally matched baseline while reducing trainable parameters.'
    ]
  },
  experience: [
    {
      type: 'Internship',
      period: 'Professional Training · Dhaka, BD',
      title: 'Web & Software Developer Intern',
      org: 'nTier Solutions Ltd — Sheltech Godhuli, Plot 65, Road No. 13, Dhaka 1230',
      points: [
        'Developed and built components for real-world web applications utilizing Python and the Django framework.',
        'Worked on backend development, database management systems, and web application architecture layouts.',
        'Collaborated with an engineering supervisor through project-based discussions to analyze technical requirements and implement industry practices.'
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
  workshops: [
    {
      title: 'Industry Interaction Session',
      detail: 'Participated in university-organized sessions with professionals discussing real-world technology applications and career insights.'
    },
    {
      title: 'Innovation & Technology Workshop',
      detail: 'Engaged in workshops highlighting innovation, problem-solving approaches, and modern technological advancements.'
    },
    {
      title: 'Web Development Bootcamp',
      detail: 'Participated in an on-campus intensive training for HTML, CSS, and JavaScript.'
    },
    {
      title: 'Specialized Digital Tools',
      detail: 'Gained foundational exposure to Blender and Unreal Engine through online learning.'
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
 * 2. SKILLS & KNOWLEDGE MATRIX DATA
 * ============================================================================
 */
const SKILLS_DATA = [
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
    name: 'HTML5, CSS3 & Bootstrap',
    category: 'Frontend',
    level: 92,
    experience: 'Responsive UI & Figma',
    summary: 'Translating Figma designs into clean, mobile-friendly interfaces for projects like Rimado Paribahan, Travel Blog, and Digital Agency.'
  },
  {
    id: 'python_django',
    name: 'Python & Django',
    category: 'Backend & APIs',
    level: 90,
    experience: 'Marketplace & Web Backends',
    summary: 'Built production web components at nTier Solutions Ltd and full-stack platforms like LocalHub and BookStore with admin approval workflows.'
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
    level: 85,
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
 * 3. FEATURED CV PROJECTS (DEFAULT & FALLBACK FOR LIVE GITHUB API)
 * ============================================================================
 */
const FEATURED_CV_PROJECTS = [
  {
    id: 'cv-localhub',
    name: 'LocalHub',
    description:
      'Python-based neighborhood marketplace platform where local people can earn money, hire help, and sell their creations.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['python', 'django', 'marketplace', 'fullstack'],
    html_url: 'https://github.com/rimadoo/LocalHub',
    homepage: ''
  },
  {
    id: 'cv-bookstore',
    name: 'BookStore',
    description:
      'Hybrid B2C and C2C platform allowing customers to purchase books and sell secondhand copies, complete with an admin approval panel for quality control.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['python', 'django', 'b2c-c2c', 'admin-panel'],
    html_url: 'https://github.com/rimadoo/BookStore',
    homepage: ''
  },
  {
    id: 'cv-rimado-paribahan',
    name: 'Rimado-Paribahan',
    description:
      'Web-based Bus Ticket Management application developed using JavaScript, HTML, and CSS to streamline seat selection and ticket booking.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['javascript', 'html', 'css', 'booking-system'],
    html_url: 'https://github.com/rimadoo/Rimado-Paribahan',
    homepage: ''
  },
  {
    id: 'cv-travel-blog',
    name: 'Travel-Blog',
    description:
      'Personal blogging website designed to showcase travel stories and experiences with a clean, user-friendly interface.',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['frontend', 'blog', 'responsive-ui'],
    html_url: 'https://github.com/rimadoo/Travel-Blog',
    homepage: ''
  },
  {
    id: 'cv-digital-agency',
    name: 'Digital-Agency',
    description:
      'Responsive website simulating a modern digital agency online presence with clean layout structure.',
    language: 'CSS',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['html', 'css', 'responsive-design'],
    html_url: 'https://github.com/rimadoo/Build-A-Digital-Agency-Website-Using-HTML-and-CSS',
    homepage: ''
  },
  {
    id: 'cv-b9a3',
    name: 'B9A3',
    description:
      'Frontend practice project focused on modern layout structure, component styling, and interactive UI.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['frontend', 'javascript', 'ui'],
    html_url: 'https://github.com/rimadoo/B9A3',
    homepage: ''
  }
];

const CYCLING_ROLES = [
  'React.js Web Apps',
  'Node.js & MongoDB APIs',
  'Python & Django Backends',
  'PyTorch Deep Learning'
];

export default function App() {
  // Theme state: true = Black (Dark), false = White (Light)
  const [isDark, setIsDark] = useState(true);
  const [blindCurtainActive, setBlindCurtainActive] = useState(false);

  // Pull-cord physics state (real-life window rope pull!)
  const [cordPullY, setCordPullY] = useState(0);
  const [isDraggingCord, setIsDraggingCord] = useState(false);
  const dragStartY = useRef(0);
  const didDragPull = useRef(false);

  // Navigation & mobile drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [roleIndex, setRoleIndex] = useState(0);

  // Round Profile Photo preview (supports config URL or local upload test)
  const [avatarSrc, setAvatarSrc] = useState(PORTFOLIO_CONFIG.avatarUrl);
  const fileInputRef = useRef(null);

  // Interactive Skills Matrix state
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS_DATA[0]);

  // Live GitHub + Vercel Projects API state
  const [githubUser, setGithubUser] = useState(PORTFOLIO_CONFIG.githubUsername);
  const [inputUsername, setInputUsername] = useState(PORTFOLIO_CONFIG.githubUsername);
  const [projects, setProjects] = useState(FEATURED_CV_PROJECTS);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [apiError, setApiError] = useState('');
  const [usingLiveApi, setUsingLiveApi] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [showApiGuide, setShowApiGuide] = useState(false);

  // Contact form & toast state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Toggle theme with a smooth window-blind wipe animation
  const toggleThemeWithBlind = () => {
    setBlindCurtainActive(true);
    setTimeout(() => {
      setIsDark((prev) => !prev);
    }, 180);
    setTimeout(() => {
      setBlindCurtainActive(false);
    }, 520);
  };

  // Pull-cord pointer handlers (click OR drag down like a real window cord)
  const handleCordPointerDown = (e) => {
    setIsDraggingCord(true);
    didDragPull.current = false;
    dragStartY.current = e.clientY;
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleCordPointerMove = (e) => {
    if (!isDraggingCord) return;
    const delta = Math.max(0, Math.min(54, e.clientY - dragStartY.current));
    if (delta > 6) {
      didDragPull.current = true;
    }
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

  // Handle round profile photo preview upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setAvatarSrc(objectUrl);
    triggerToast('Profile photo preview updated!');
  };

  // Fetch public repositories from GitHub REST API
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
        `https://api.github.com/users/${encodeURIComponent(cleanName)}/repos?sort=updated&per_page=12`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`GitHub user "${cleanName}" was not found.`);
        }
        throw new Error(`GitHub API returned status ${response.status}.`);
      }

      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        setProjects(FEATURED_CV_PROJECTS);
        setUsingLiveApi(false);
        triggerToast(`Connected to @${cleanName}, showing curated CV repositories.`, 'info');
      } else {
        setProjects(data);
        setUsingLiveApi(true);
        setGithubUser(cleanName);
        triggerToast(`Synced ${data.length} live repositories for @${cleanName}!`);
      }
    } catch (err) {
      setApiError(`${err.message || 'Could not reach GitHub API.'} Showing CV repositories instead.`);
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
    return projects.filter((repo) => {
      const matchesSearch =
        !projectSearch.trim() ||
        repo.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
        (repo.description || '').toLowerCase().includes(projectSearch.toLowerCase());

      if (!matchesSearch) return false;

      if (projectFilter === 'Live Demo') {
        return Boolean(repo.homepage && repo.homepage.trim().length > 0);
      }
      if (projectFilter === 'Python') {
        return repo.language === 'Python';
      }
      if (projectFilter === 'JavaScript / TS') {
        return repo.language === 'JavaScript' || repo.language === 'TypeScript';
      }
      return true;
    });
  }, [projects, projectFilter, projectSearch]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  // Theme helper tokens for crisp Black (Dark) vs White (Light) modes
  const cardCls = isDark
    ? 'bg-neutral-900/75 border-neutral-800'
    : 'bg-white border-slate-200 shadow-sm';
  const subCardCls = isDark
    ? 'bg-neutral-950/75 border-neutral-800/90'
    : 'bg-slate-50 border-slate-200';
  const inputCls = isDark
    ? 'bg-neutral-950 border-neutral-800 text-white placeholder:text-neutral-500'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400';
  const mutedTextCls = isDark ? 'text-neutral-400' : 'text-slate-600';
  const bodyTextCls = isDark ? 'text-neutral-300' : 'text-slate-700';
  const headingTextCls = isDark ? 'text-white' : 'text-slate-950';

  return (
    <div
      className={`min-h-screen font-sans overflow-x-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-black text-neutral-100 selection:bg-cyan-500/30 selection:text-cyan-200'
          : 'bg-slate-50 text-slate-900 selection:bg-cyan-500/20 selection:text-cyan-900'
      }`}
    >
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes blindSweep {
          0% { transform: scaleY(0); opacity: 0.9; }
          45% { transform: scaleY(1); opacity: 0.95; }
          100% { transform: scaleY(0); opacity: 0; transform-origin: bottom; }
        }
        .animate-fade-up {
          animation: fadeSlideUp 0.55s ease-out forwards;
        }
        .animate-float {
          animation: floatSlow 4s ease-in-out infinite;
        }
        .animate-blind-sweep {
          animation: blindSweep 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transform-origin: top;
        }
      `}</style>

      {/* Real-Life Window Blind Transition Overlay */}
      {blindCurtainActive && (
        <div
          className={`fixed inset-0 z-50 pointer-events-none animate-blind-sweep ${
            isDark ? 'bg-white/90' : 'bg-black/90'
          }`}
        />
      )}

      {/* Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-32 -left-24 w-96 h-96 rounded-full blur-3xl ${
            isDark ? 'bg-cyan-500/10' : 'bg-cyan-400/15'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl ${
            isDark ? 'bg-indigo-500/10' : 'bg-indigo-400/15'
          }`}
        />
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md animate-fade-up ${
            isDark ? 'bg-neutral-900/95 border-neutral-700 text-neutral-100' : 'bg-white/95 border-slate-200 text-slate-900'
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

      {/* ===================================================================
          NAVIGATION BAR + HANGING WINDOW PULL-CORD TOGGLE
      =================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark ? 'border-neutral-800/80 bg-black/80' : 'border-slate-200 bg-white/85'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between relative">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="px-2.5 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform font-mono text-xs font-bold text-white">
              {PORTFOLIO_CONFIG.monogram}
            </div>
            <div>
              <span className={`font-semibold tracking-tight block leading-none text-sm ${headingTextCls}`}>
                {PORTFOLIO_CONFIG.shortName}
              </span>
              <span className="text-[11px] text-cyan-500 font-medium">
                Software &amp; AI Engineer
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? isDark
                      ? 'bg-neutral-800 text-cyan-300'
                      : 'bg-cyan-50 text-cyan-700'
                    : isDark
                    ? 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 pr-10 sm:pr-12">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isDark
                  ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25'
                  : 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100'
              }`}
            >
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isDark ? 'text-neutral-300 hover:bg-neutral-800' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* UNIQUE WINDOW PULL-CORD / ROPE TOGGLE (CLICK OR PULL DOWN) */}
          <div
            onPointerDown={handleCordPointerDown}
            onPointerMove={handleCordPointerMove}
            onPointerUp={handleCordPointerUp}
            onPointerCancel={handleCordPointerUp}
            title="Pull down or click the rope to open/close Dark & Light mode"
            className="absolute right-4 sm:right-6 top-0 z-50 flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none group"
          >
            {/* Ceiling Anchor */}
            <div
              className={`w-3 h-1.5 rounded-b-full ${
                isDark ? 'bg-neutral-600' : 'bg-slate-400'
              }`}
            />
            {/* Braided Rope Cord (Stretches when pulled down) */}
            <div
              className={`w-0.5 transition-all ${
                isDraggingCord ? 'duration-0' : 'duration-300 ease-out'
              } ${isDark ? 'bg-neutral-400' : 'bg-slate-500'}`}
              style={{ height: `${36 + cordPullY}px` }}
            />
            {/* Wooden / Metallic Pull Handle Tassel */}
            <div
              className={`w-7 h-7 rounded-full border-2 shadow-lg flex items-center justify-center transition-transform group-hover:scale-110 ${
                isDark
                  ? 'bg-neutral-900 border-amber-400/80 text-amber-300 shadow-amber-500/10'
                  : 'bg-white border-indigo-500 text-indigo-600 shadow-indigo-500/15'
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </div>
            <span
              className={`mt-1 text-[9px] font-mono tracking-tight px-1.5 py-0.5 rounded opacity-80 group-hover:opacity-100 ${
                isDark ? 'bg-neutral-900/90 text-neutral-300' : 'bg-white/90 text-slate-700 border border-slate-200'
              }`}
            >
              PULL
            </span>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t px-4 py-3 space-y-1 ${
              isDark ? 'border-neutral-800 bg-black/95' : 'border-slate-200 bg-white/95'
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isDark
                    ? 'text-neutral-300 hover:bg-neutral-900 hover:text-cyan-300'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-cyan-700'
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
            SECTION 1: ANIMATED HERO WITH ROUND PROFILE PHOTO
        ================================================================= */}
        <section id="hero" className="pt-14 sm:pt-20 animate-fade-up">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium ${
                  isDark
                    ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                    : 'bg-cyan-50 border-cyan-200 text-cyan-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {PORTFOLIO_CONFIG.location} • B.Sc. CSE @ IUBAT
              </div>

              <div className="space-y-2">
                <p className="text-sm font-mono text-cyan-500">Hi, I&apos;m {PORTFOLIO_CONFIG.name}</p>
                <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] ${headingTextCls}`}>
                  Building{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 bg-clip-text text-transparent">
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  View Projects
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('research')}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-medium text-sm transition-all ${
                    isDark
                      ? 'bg-neutral-900 border-neutral-700 text-neutral-200 hover:border-cyan-500/50 hover:text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:border-cyan-500'
                  }`}
                >
                  <FlaskConical className="w-4 h-4 text-indigo-500" />
                  AI Thesis Work
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-medium text-sm transition-all ${
                    isDark
                      ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Mail className="w-4 h-4 text-cyan-500" />
                  Contact
                </button>
              </div>
            </div>

            {/* Right Column: Round Profile Photo + Live Stack Card */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6">
              {/* Round Profile Photo Frame */}
              <div className="relative group">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-600 shadow-2xl shadow-cyan-500/20">
                  <div
                    className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center relative ${
                      isDark ? 'bg-neutral-950' : 'bg-slate-100'
                    }`}
                  >
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={PORTFOLIO_CONFIG.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <span className="text-3xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                          {PORTFOLIO_CONFIG.monogram}
                        </span>
                        <span className={`text-[11px] mt-1 ${mutedTextCls}`}>
                          Your Round Photo
                        </span>
                      </div>
                    )}

                    {/* Hover button to test your photo right in preview */}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white text-xs font-medium"
                    >
                      <Camera className="w-5 h-5 text-cyan-300" />
                      <span>{avatarSrc ? 'Change Photo' : 'Upload Photo'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Compact Stack Card */}
              <div className={`w-full animate-float rounded-2xl border p-5 backdrop-blur-md space-y-2.5 ${cardCls}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-500">remadul.stack</span>
                  <span className={`text-[11px] ${mutedTextCls}`}>Pull top-right rope for {isDark ? 'White' : 'Black'} mode</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                    <Layout className="w-4 h-4 text-cyan-500 mx-auto mb-1" />
                    <p className={`text-xs font-semibold ${headingTextCls}`}>React.js</p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                    <Server className="w-4 h-4 text-indigo-500 mx-auto mb-1" />
                    <p className={`text-xs font-semibold ${headingTextCls}`}>Express + DB</p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${subCardCls}`}>
                    <FlaskConical className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                    <p className={`text-xs font-semibold ${headingTextCls}`}>PyTorch AI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: ABOUT ME
        ================================================================= */}
        <section id="about" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium">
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
                <div
                  key={item.label}
                  className={`rounded-2xl border p-5 hover:border-cyan-500/40 transition-colors ${cardCls}`}
                >
                  <p className={`text-xs uppercase tracking-wider ${mutedTextCls}`}>{item.label}</p>
                  <p className={`text-sm sm:text-base font-semibold mt-1.5 ${headingTextCls}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3: AI & RESEARCH WORK (THESIS)
        ================================================================= */}
        <section id="research" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 text-indigo-500 text-sm font-medium">
            <FlaskConical className="w-4 h-4" />
            <span>AI &amp; Research Work</span>
          </div>

          <div
            className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${
              isDark
                ? 'bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 border-indigo-500/30'
                : 'bg-white border-indigo-200 shadow-sm'
            }`}
          >
            <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b pb-5 ${isDark ? 'border-neutral-800' : 'border-slate-200'}`}>
              <div className="space-y-2">
                <h2 className={`text-xl sm:text-2xl font-bold ${headingTextCls}`}>
                  {PORTFOLIO_CONFIG.thesis.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_CONFIG.thesis.stack.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-md border ${
                        isDark
                          ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/20'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className={`px-4 py-2.5 rounded-xl border text-center ${subCardCls}`}>
                  <p className={`text-[11px] uppercase ${mutedTextCls}`}>CIFAR-10 Acc</p>
                  <p className="text-lg font-bold text-emerald-500">{PORTFOLIO_CONFIG.thesis.accuracy}</p>
                </div>
                <div className={`px-4 py-2.5 rounded-xl border text-center ${subCardCls}`}>
                  <p className={`text-[11px] uppercase ${mutedTextCls}`}>Baseline Gain</p>
                  <p className="text-lg font-bold text-cyan-500">{PORTFOLIO_CONFIG.thesis.gain}</p>
                </div>
              </div>
            </div>

            <ul className="grid sm:grid-cols-2 gap-4">
              {PORTFOLIO_CONFIG.thesis.bullets.map((bullet, i) => (
                <li
                  key={i}
                  className={`p-4 rounded-xl border text-sm leading-relaxed flex gap-3 ${subCardCls} ${bodyTextCls}`}
                >
                  <span className="text-indigo-500 font-mono text-xs mt-0.5">0{i + 1}</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: INTERACTIVE SKILLS & KNOWLEDGE MATRIX
        ================================================================= */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium mb-1">
                <Cpu className="w-4 h-4" />
                <span>Technical Expertise</span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                Interactive Skills &amp; Stack
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Frontend', 'Backend & APIs', 'AI & Research', 'Database & DevOps'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkillFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    skillFilter === cat
                      ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                      : isDark
                      ? 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-700'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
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
                          ? 'bg-neutral-900 border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                          : 'bg-cyan-50/70 border-cyan-500 shadow-md'
                        : `${cardCls} hover:border-cyan-500/40`
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-semibold text-sm ${headingTextCls}`}>{skill.name}</span>
                      <span className="text-xs font-mono text-cyan-500">{skill.level}%</span>
                    </div>
                    <div className={`w-full h-1.5 rounded-full overflow-hidden mb-2.5 ${isDark ? 'bg-neutral-800' : 'bg-slate-200'}`}>
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-500"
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
                <span className={`text-xs px-2.5 py-1 rounded-md font-medium ${isDark ? 'bg-cyan-500/10 text-cyan-300' : 'bg-cyan-50 text-cyan-700'}`}>
                  {selectedSkill.category}
                </span>
                <span className={`text-xs font-mono ${mutedTextCls}`}>
                  Proficiency: {selectedSkill.level}%
                </span>
              </div>
              <h3 className={`text-xl font-bold ${headingTextCls}`}>{selectedSkill.name}</h3>
              <p className={`text-sm leading-relaxed ${bodyTextCls}`}>{selectedSkill.summary}</p>
              <div className={`pt-2 border-t flex items-center gap-2 text-xs ${isDark ? 'border-neutral-800' : 'border-slate-200'} ${mutedTextCls}`}>
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Also experienced with C/C++, Java, Visual Studio, and Figma.</span>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 5: LIVE GITHUB + VERCEL PROJECTS API GRID
        ================================================================= */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium mb-1">
                <Layers className="w-4 h-4" />
                <span>Portfolio &amp; Live API</span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
                Projects &amp; GitHub Repositories
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowApiGuide((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-xs font-medium border px-3 py-2 rounded-lg self-start md:self-auto ${
                isDark
                  ? 'text-cyan-300 hover:text-cyan-200 bg-cyan-500/10 border-cyan-500/20'
                  : 'text-cyan-700 hover:text-cyan-800 bg-cyan-50 border-cyan-200'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              {showApiGuide ? 'Hide API Guide' : 'How GitHub + Vercel API Works'}
            </button>
          </div>

          {showApiGuide && (
            <div className={`rounded-2xl border p-5 text-sm space-y-2 animate-fade-up ${cardCls} ${bodyTextCls}`}>
              <p className={`font-semibold ${headingTextCls}`}>
                How your portfolio syncs with GitHub &amp; Vercel
              </p>
              <p className="leading-relaxed">
                This grid queries <code className="text-cyan-500">api.github.com/users/rimadoo/repos</code> (or your Express backend <code className="text-cyan-500">/api/projects</code>). When you add a <code className="text-cyan-500">*.vercel.app</code> URL to any repo&apos;s Website field on GitHub, a <strong>Live</strong> button appears automatically.
              </p>
            </div>
          )}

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
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-500 ${inputCls}`}
                />
              </div>
              <button
                type="submit"
                disabled={loadingRepos}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-60 transition-colors"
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
                  className={`pl-8 pr-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-cyan-500 w-36 sm:w-44 ${inputCls}`}
                />
              </div>

              {['All', 'Python', 'JavaScript / TS', 'Live Demo'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setProjectFilter(tab)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors border ${
                    projectFilter === tab
                      ? isDark
                        ? 'bg-neutral-800 text-cyan-300 border-cyan-500/40'
                        : 'bg-cyan-50 text-cyan-700 border-cyan-300'
                      : isDark
                      ? 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-neutral-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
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
            <p className="text-xs text-emerald-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Synced with live GitHub API for @{githubUser}
            </p>
          )}

          {loadingRepos ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div key={n} className={`h-56 rounded-2xl border p-6 animate-pulse flex flex-col justify-between ${cardCls}`}>
                  <div className="space-y-3">
                    <div className={`h-5 w-1/2 rounded ${isDark ? 'bg-neutral-800' : 'bg-slate-200'}`} />
                    <div className={`h-4 w-full rounded ${isDark ? 'bg-neutral-800/70' : 'bg-slate-200/70'}`} />
                    <div className={`h-4 w-3/4 rounded ${isDark ? 'bg-neutral-800/70' : 'bg-slate-200/70'}`} />
                  </div>
                  <div className={`h-8 w-full rounded-xl ${isDark ? 'bg-neutral-800/60' : 'bg-slate-200/60'}`} />
                </div>
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className={`rounded-2xl border p-10 text-center space-y-2 ${cardCls}`}>
              <p className={`font-medium ${headingTextCls}`}>No matching projects found.</p>
              <p className={`text-xs ${mutedTextCls}`}>
                Try clearing your search filter or switching back to &quot;All&quot;.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((repo) => (
                <article
                  key={repo.id}
                  className={`group rounded-2xl border hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl ${cardCls}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-semibold text-base group-hover:text-cyan-500 transition-colors break-words ${headingTextCls}`}>
                        {repo.name}
                      </h3>
                      {repo.language && (
                        <span className={`shrink-0 text-[11px] px-2.5 py-0.5 rounded-full border ${subCardCls} ${bodyTextCls}`}>
                          {repo.language}
                        </span>
                      )}
                    </div>

                    <p className={`text-sm line-clamp-3 leading-relaxed ${mutedTextCls}`}>
                      {repo.description || 'Repository hosted on GitHub.'}
                    </p>

                    {Array.isArray(repo.topics) && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <span
                            key={topic}
                            className={`text-[11px] px-2 py-0.5 rounded-md ${
                              isDark ? 'bg-cyan-500/10 text-cyan-300' : 'bg-cyan-50 text-cyan-700'
                            }`}
                          >
                            #{topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className={`pt-5 mt-5 border-t flex items-center justify-between gap-2 ${isDark ? 'border-neutral-800/80' : 'border-slate-200'}`}>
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
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                          isDark ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>

                      {repo.homepage && repo.homepage.trim() !== '' && (
                        <a
                          href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
                            isDark
                              ? 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border-cyan-500/30'
                              : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200'
                          }`}
                        >
                          <Globe className="w-3.5 h-3.5" />
                          Live
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* =================================================================
            SECTION 6: EXPERIENCE, EDUCATION, WORKSHOPS & REFERENCES
        ================================================================= */}
        <section id="experience" className="scroll-mt-24 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium">
                <Briefcase className="w-4 h-4" />
                <span>Experience &amp; Training</span>
              </div>
              <h2 className={`text-2xl font-bold ${headingTextCls}`}>Professional Journey</h2>

              <div className="space-y-4">
                {PORTFOLIO_CONFIG.experience.map((exp, idx) => (
                  <div key={idx} className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${cardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs px-2.5 py-1 rounded-md font-medium ${isDark ? 'bg-cyan-500/10 text-cyan-300' : 'bg-cyan-50 text-cyan-700'}`}>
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
              <div className="flex items-center gap-2 text-indigo-500 text-sm font-medium">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Background</span>
              </div>
              <h2 className={`text-2xl font-bold ${headingTextCls}`}>Education</h2>

              <div className="space-y-4">
                {PORTFOLIO_CONFIG.education.map((edu, idx) => (
                  <div key={idx} className={`rounded-2xl border p-5 space-y-1.5 ${cardCls}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-indigo-500">{edu.period}</span>
                      <span className="text-xs font-semibold text-emerald-500">{edu.score}</span>
                    </div>
                    <h3 className={`text-sm font-bold ${headingTextCls}`}>{edu.degree}</h3>
                    <p className={`text-xs ${mutedTextCls}`}>{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
                <div className={`flex items-center gap-2 text-sm font-semibold ${headingTextCls}`}>
                  <Languages className="w-4 h-4 text-cyan-500" />
                  <span>Languages</span>
                </div>
                <div className="flex gap-2">
                  {PORTFOLIO_CONFIG.languages.map((lang) => (
                    <span
                      key={lang}
                      className={`text-xs px-3 py-1 rounded-full border ${subCardCls} ${bodyTextCls}`}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
                <div className={`pt-3 border-t space-y-2 ${isDark ? 'border-neutral-800' : 'border-slate-200'}`}>
                  <p className={`text-xs font-semibold flex items-center gap-1.5 ${bodyTextCls}`}>
                    <Music className="w-3.5 h-3.5 text-amber-500" />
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

          <div className="grid lg:grid-cols-12 gap-8">
            <div className={`lg:col-span-7 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <div className="flex items-center gap-2 text-amber-500 text-sm font-semibold">
                <Award className="w-4 h-4" />
                <span>Workshops &amp; Seminars</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {PORTFOLIO_CONFIG.workshops.map((ws, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border space-y-1 ${subCardCls}`}>
                    <p className={`text-sm font-semibold ${headingTextCls}`}>{ws.title}</p>
                    <p className={`text-xs leading-relaxed ${mutedTextCls}`}>{ws.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`lg:col-span-5 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <div className="flex items-center gap-2 text-cyan-500 text-sm font-semibold">
                <Users className="w-4 h-4" />
                <span>References</span>
              </div>
              <div className="space-y-3">
                {PORTFOLIO_CONFIG.references.map((ref, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border space-y-1 ${subCardCls}`}>
                    <p className={`text-sm font-semibold ${headingTextCls}`}>{ref.name}</p>
                    <p className={`text-xs ${mutedTextCls}`}>{ref.role}</p>
                    <p className="text-xs text-cyan-500 font-mono">
                      {ref.email} · {ref.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 7: CONTACT FORM & SOCIAL LINKS
        ================================================================= */}
        <section id="contact" className="scroll-mt-24 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium mb-1">
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${headingTextCls}`}>
              Contact &amp; Socials
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className={`lg:col-span-5 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
              <p className={`text-sm leading-relaxed ${bodyTextCls}`}>
                Open to software engineering roles, full-stack web projects, and AI research collaborations. Reach out directly below.
              </p>

              <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${subCardCls}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span className={`text-sm truncate ${bodyTextCls}`}>{PORTFOLIO_CONFIG.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs shrink-0 transition-colors ${
                    isDark ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  }`}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className={`p-3.5 rounded-xl border flex items-center gap-2.5 ${subCardCls}`}>
                <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className={`text-sm ${bodyTextCls}`}>{PORTFOLIO_CONFIG.phone}</span>
              </div>

              <div className={`p-3.5 rounded-xl border flex items-center gap-2.5 ${subCardCls}`}>
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className={`text-sm ${bodyTextCls}`}>{PORTFOLIO_CONFIG.location}</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hover:border-cyan-500/40 text-sm transition-colors ${subCardCls} ${bodyTextCls}`}
                >
                  <Github className="w-4 h-4 text-cyan-500" />
                  GitHub
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hover:border-cyan-500/40 text-sm transition-colors ${subCardCls} ${bodyTextCls}`}
                >
                  <Linkedin className="w-4 h-4 text-indigo-500" />
                  LinkedIn
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className={`lg:col-span-7 rounded-2xl border p-6 space-y-4 ${cardCls}`}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${mutedTextCls}`}>Your Name</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-500 ${inputCls}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${mutedTextCls}`}>Email Address</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-500 ${inputCls}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${mutedTextCls}`}>Subject</label>
                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  placeholder="Project collaboration or software engineering role"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-500 ${inputCls}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${mutedTextCls}`}>Message</label>
                <textarea
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell me about what you're building..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-500 resize-none ${inputCls}`}
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm hover:brightness-110 disabled:opacity-60 transition-all"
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

      {/* ===================================================================
          DETAILED MULTI-COLUMN FOOTER
      =================================================================== */}
      <footer
        className={`border-t transition-colors duration-300 ${
          isDark ? 'border-neutral-800/80 bg-neutral-950' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 font-mono text-xs font-bold text-white">
                {PORTFOLIO_CONFIG.monogram}
              </span>
              <span className={`font-bold ${headingTextCls}`}>{PORTFOLIO_CONFIG.name}</span>
            </div>
            <p className={`text-sm leading-relaxed max-w-sm ${mutedTextCls}`}>
              Full-Stack Software Engineer &amp; AI Researcher building React.js interfaces, Node.js + Express + MongoDB backends, and PyTorch deep learning systems.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Full-Stack &amp; AI Engineering Roles
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${headingTextCls}`}>
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`hover:text-cyan-500 transition-colors ${mutedTextCls}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${headingTextCls}`}>
              Direct Contact &amp; Stack
            </h3>
            <div className={`space-y-2 text-sm ${mutedTextCls}`}>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{PORTFOLIO_CONFIG.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>{PORTFOLIO_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{PORTFOLIO_CONFIG.location}</span>
              </p>
            </div>
            <div className="pt-2 flex gap-2">
              <a
                href={PORTFOLIO_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg border hover:border-cyan-500/50 transition-colors ${subCardCls} ${bodyTextCls}`}
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg border hover:border-cyan-500/50 transition-colors ${subCardCls} ${bodyTextCls}`}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className={`border-t py-5 text-center text-xs ${isDark ? 'border-neutral-900 text-neutral-500' : 'border-slate-200 text-slate-500'}`}>
          {PORTFOLIO_CONFIG.monogram} © {new Date().getFullYear()} {PORTFOLIO_CONFIG.shortName} · Built with React.js, Tailwind CSS, Express &amp; MongoDB
        </div>
      </footer>
    </div>
  );
}