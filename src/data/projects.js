import {
  ArrowLeftRight,
  Banknote,
  BarChart3,
  Bookmark,
  Bot,
  Boxes,
  Building2,
  CalendarDays,
  Car,
  CheckCircle2,
  Clapperboard,
  CloudSun,
  Coffee,
  Compass,
  CreditCard,
  Film,
  FlaskConical,
  FolderKanban,
  Gamepad2,
  Gavel,
  Gem,
  Ghost,
  GraduationCap,
  HandCoins,
  HardHat,
  Heart,
  HeartHandshake,
  HeartPulse,
  Home,
  Joystick,
  KeyRound,
  Landmark,
  Leaf,
  Library,
  LineChart,
  Lock,
  Map as MapIcon,
  FileSpreadsheet,
  ShieldCheck,
  Mic,
  Languages,
  MapPin,
  Medal,
  Package,
  PartyPopper,
  Popcorn,
  Receipt,
  Repeat,
  Rocket,
  Route,
  Satellite,
  Settings,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sprout,
  Star,
  Timer,
  TrendingDown,
  Trophy,
  Truck,
  Tv,
  User,
  Users,
  Wallet,
} from "lucide-react";
import nexomanagerImg from "../assets/projects/nexomanager.webp";
import sanadImg from "../assets/projects/sanad.webp";
import nexoraImg from "../assets/projects/nexora.webp";
import imaraImg from "../assets/projects/imara360.webp";
import reserverImg from "../assets/projects/reserverdark.webp";
import olivemillImg from "../assets/projects/olivemill.webp";
import kenznaImg from "../assets/projects/kenzna.webp";
import warehouseImg from "../assets/projects/warehouseos.webp";
import storeImg from "../assets/store.webp";
import carImg from "../assets/locationVoiture.webp";
import healthcareImg from "../assets/healthcare.webp";
import expenseImg from "../assets/ExpenseTracker.webp";

export const GITHUB_USER = "Houssamar-hub";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
const repo = (name) => `${GITHUB_URL}/${name}`;

export const featuredProjects = [
  {
    title: "NexoManager",
    category: "SaaS / ERP",
    icon: GraduationCap,
    tagline: "Multi-tenant SaaS for learning centers",
    description:
      "A secure multi-tenant SaaS for tutoring & learning centers. Each center gets a strictly isolated workspace to manage students, groups, teachers, schedules, attendance and payments — with Excel/PDF exports, automated jobs and live analytics dashboards.",
    highlights: [
      { icon: Building2, text: "Multi-tenant isolation" },
      { icon: BarChart3, text: "Analytics & charts" },
      { icon: FileSpreadsheet, text: "PDF / Excel exports" },
      { icon: ShieldCheck, text: "JWT + Helmet security" },
    ],
    technologies: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind"],
    image: nexomanagerImg,
    githubLink: repo("NexoManager"),
    liveLink: "https://nexomanager.vercel.app",
    accent: "from-violet-500 via-indigo-500 to-cyan-400",
  },
  {
    title: "SANAD · Dar Aman",
    category: "Mobile",
    icon: HeartHandshake,
    tagline: "Humanitarian platform with an AI voice assistant",
    description:
      "A Moroccan humanitarian platform connecting vulnerable women to verified structures: safe housing, legal & psychological support, jobs, training and emergency help — in Darija, Arabic and French, with a text & voice AI assistant.",
    highlights: [
      { icon: Smartphone, text: "Expo mobile + web app" },
      { icon: Mic, text: "AI text & voice assistant" },
      { icon: MapPin, text: "Maps & geolocation" },
      { icon: Languages, text: "Darija · Arabic · French" },
    ],
    technologies: ["TypeScript", "React Native", "Expo", "Node.js", "MongoDB", "Zod"],
    image: sanadImg,
    githubLink: repo("SANAD"),
    liveLink: null,
    accent: "from-pink-500 via-rose-400 to-amber-300",
  },
];

// Projects without a screenshot get an illustrated `cover` (icons + gradient).
export const projects = [
  {
    title: "NEXORA",
    icon: ShoppingCart,
    description:
      "Offline-first Android app for smart shop management — sales, inventory, stock alerts and business insights. One shop, total control.",
    technologies: ["Flutter", "Dart", "Android"],
    category: "Mobile",
    image: nexoraImg,
    githubLink: repo("NEXORA"),
  },
  {
    title: "IMARA 360",
    icon: HardHat,
    description:
      "ERP platform for construction, real estate and large projects: planning, budgets, sites, documents and real-time collaboration.",
    technologies: ["TypeScript", "React", "Express", "MongoDB", "Socket.io"],
    category: "SaaS / ERP",
    image: imaraImg,
    githubLink: repo("BuildCore"),
  },
  {
    title: "ReserverDark",
    icon: Home,
    description:
      "Short-term rental platform for Morocco — listings, bookings, real-time chat, multilingual UI and an AI assistant powered by Gemini.",
    technologies: ["React 19", "Node.js", "MongoDB", "Socket.io", "Gemini AI"],
    category: "Full-Stack",
    image: reserverImg,
    githubLink: repo("ReserverDark"),
  },
  {
    title: "OliveMill Manager",
    icon: Leaf,
    description:
      "Full-stack ERP for olive oil mills with a 100% Arabic RTL interface: olive intake, production, clients, invoices and statistics.",
    technologies: ["React", "Express", "MongoDB", "Recharts", "Tailwind"],
    category: "SaaS / ERP",
    image: olivemillImg,
    githubLink: repo("OliveMill-Manager"),
  },
  {
    title: "Kenzna",
    icon: Gem,
    description:
      "Premium Moroccan e-commerce store for dried fruits, nuts and honey products — catalog, cart, orders, invoices and admin dashboard.",
    technologies: ["React", "Vite", "Express", "MongoDB", "Cloudinary"],
    category: "E-commerce",
    image: kenznaImg,
    githubLink: repo("Kenzna"),
  },
  {
    title: "WarehouseOS",
    icon: Package,
    description:
      "Warehouse management system to track inventory, stock movements and orders, with authentication and a tested codebase.",
    technologies: ["Next.js", "TypeScript", "NextAuth", "MongoDB", "Jest"],
    category: "SaaS / ERP",
    image: warehouseImg,
    githubLink: repo("WarehouseOS"),
  },
  {
    title: "Car Rental Platform",
    icon: Car,
    description:
      "Car rental app with 3D visuals, interactive maps, Google OAuth, booking calendar and an admin dashboard with charts.",
    technologies: ["React", "Three.js", "Redux", "Express", "MongoDB", "Leaflet"],
    category: "Full-Stack",
    image: carImg,
    githubLink: repo("car-apps"),
  },
  {
    title: "Noura Couture",
    icon: Shirt,
    description:
      "Luxury e-commerce for a fashion atelier with real-time updates, Cloudinary media and a smooth shopping experience.",
    technologies: ["React", "Express", "MongoDB", "Socket.io"],
    category: "E-commerce",
    image: storeImg,
    githubLink: repo("store-noura"),
    liveLink: "https://store-noura.vercel.app",
  },
  {
    title: "Café Manager",
    icon: Coffee,
    description:
      "Café management app with drag & drop orders, calendar, analytics and an AI assistant powered by Claude.",
    technologies: ["React", "Express", "MongoDB", "Claude AI", "dnd-kit"],
    category: "SaaS / ERP",
    cover: { icons: [Receipt, BarChart3, Bot], from: "#7c2d12", to: "#f59e0b" },
    githubLink: repo("gestion-cafe"),
  },
  {
    title: "CrowdFund Manager",
    icon: HandCoins,
    description:
      "Full-stack crowdfunding platform — campaigns, contributions, roles and dashboards with charts, Redux Toolkit and tests.",
    technologies: ["React", "Redux", "Express", "MongoDB", "Chart.js"],
    category: "Full-Stack",
    cover: { icons: [Rocket, LineChart, Users], from: "#065f46", to: "#22d3ee" },
    githubLink: repo("CrowdFund-Manager-full-stack---V2"),
  },
  {
    title: "Location Sharck",
    icon: KeyRound,
    description:
      "Rental management platform with media uploads, statistics dashboards and a smooth animated UI.",
    technologies: ["React", "Express", "MongoDB", "Cloudinary", "Chart.js"],
    category: "Full-Stack",
    cover: { icons: [KeyRound, CalendarDays, BarChart3], from: "#1e3a8a", to: "#06b6d4" },
    githubLink: repo("location-sharck"),
  },
  {
    title: "Smart Invoice",
    icon: Receipt,
    description:
      "Smart invoicing app to create, track and manage invoices with secure authentication and validation.",
    technologies: ["React", "Express", "MongoDB", "JWT", "Joi"],
    category: "Full-Stack",
    cover: { icons: [CreditCard, TrendingDown, Building2], from: "#312e81", to: "#a78bfa" },
    githubLink: repo("Smart-ivoice"),
  },
  {
    title: "ARSAM Manager",
    icon: FolderKanban,
    description:
      "Business management dashboard with secure authentication and a clean, modern interface.",
    technologies: ["React", "Express", "MongoDB", "Tailwind"],
    category: "Full-Stack",
    cover: { icons: [CheckCircle2, Users, Settings], from: "#4c1d95", to: "#ec4899" },
    githubLink: repo("ARSAM-MANAGER"),
  },
  {
    title: "Library Management",
    icon: Library,
    description:
      "Library management system to handle books, members and loans with validated forms.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Zod"],
    category: "Full-Stack",
    cover: { icons: [Bookmark, User, CalendarDays], from: "#78350f", to: "#fbbf24" },
    githubLink: repo("library-management"),
  },
  {
    title: "SmartAgri Twin AI",
    icon: Sprout,
    description:
      "AI-powered smart agriculture digital twin that analyses farm data with Google Gemini.",
    technologies: ["React", "TypeScript", "Express", "Gemini AI"],
    category: "Frontend",
    cover: { icons: [Bot, CloudSun, Satellite], from: "#14532d", to: "#84cc16" },
    githubLink: repo("ai-smartagritwin-"),
  },
  {
    title: "TruckTracker",
    icon: Truck,
    description: "Mobile app to follow trucks and deliveries with tab & stack navigation.",
    technologies: ["React Native", "Expo", "TypeScript"],
    category: "Mobile",
    cover: { icons: [MapPin, Route, Timer], from: "#7c2d12", to: "#fb923c" },
    githubLink: repo("TruckTracker"),
  },
  {
    title: "LogiView",
    icon: Compass,
    description: "Cross-platform logistics viewer built with Expo for mobile and web.",
    technologies: ["React Native", "Expo", "TypeScript"],
    category: "Mobile",
    cover: { icons: [Boxes, MapIcon, Smartphone], from: "#0c4a6e", to: "#38bdf8" },
    githubLink: repo("LogiView-"),
  },
  {
    title: "Rental Dashboard",
    icon: CalendarDays,
    description:
      "Rental management front-end with booking calendar, charts and global state.",
    technologies: ["React", "Zustand", "Recharts", "Tailwind"],
    category: "Frontend",
    cover: { icons: [Home, Banknote, BarChart3], from: "#3b0764", to: "#c084fc" },
    githubLink: repo("Rental"),
  },
  {
    title: "Easy Shop",
    icon: ShoppingBag,
    description: "Modern online shop built with Next.js and TypeScript.",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    category: "E-commerce",
    cover: { icons: [ShoppingCart, CreditCard, Star], from: "#831843", to: "#f472b6" },
    githubLink: repo("Easy-shop"),
  },
  {
    title: "Auction Game",
    icon: Gavel,
    description: "Interactive auction game with confetti celebrations and a fun UI.",
    technologies: ["React", "TypeScript", "Tailwind"],
    category: "Frontend",
    cover: { icons: [Trophy, PartyPopper, Banknote], from: "#713f12", to: "#facc15" },
    githubLink: repo("auction-game"),
  },
  {
    title: "AniVerse",
    icon: Tv,
    description: "Anime discovery app with routing, a mock REST API and a rich UI.",
    technologies: ["React", "Axios", "JSON Server", "Tailwind"],
    category: "Frontend",
    cover: { icons: [Star, Clapperboard, Heart], from: "#7f1d1d", to: "#f43f5e" },
    githubLink: repo("AniVerse"),
  },
  {
    title: "FilmVault",
    icon: Clapperboard,
    description: "Movie collection app to browse and save your favorite films.",
    technologies: ["React", "Vite", "Tailwind"],
    category: "Frontend",
    cover: { icons: [Popcorn, Star, Film], from: "#1e1b4b", to: "#6366f1" },
    githubLink: repo("FilmVault"),
  },
  {
    title: "Game API",
    icon: Gamepad2,
    description: "Video games explorer consuming a public games API.",
    technologies: ["React", "Axios", "React Router"],
    category: "Frontend",
    cover: { icons: [Joystick, Medal, Ghost], from: "#164e63", to: "#22d3ee" },
    githubLink: repo("Game_Api"),
  },
  {
    title: "Healthcare Pre-Admission",
    icon: HeartPulse,
    description:
      "Clinic pre-admission system with patient workflows and interactive dashboards.",
    technologies: ["MERN", "JavaScript", "UI/UX"],
    category: "Full-Stack",
    image: healthcareImg,
    githubLink: repo("Brief-Classe-MERN-HealthCare-parte-2"),
    liveLink: "https://preadmissionclinic.vercel.app",
  },
  {
    title: "SubLedger API",
    icon: Repeat,
    description: "Subscription ledger REST API with validation, auth and tests.",
    technologies: ["Express", "MongoDB", "JWT", "Jest"],
    category: "Backend",
    cover: { icons: [CreditCard, Lock, FlaskConical], from: "#1f2937", to: "#10b981" },
    githubLink: repo("SubLedger"),
  },
  {
    title: "Expense Tracker API",
    icon: Banknote,
    description: "Expense tracking REST API with validated transactions.",
    technologies: ["Node.js", "Express", "MongoDB"],
    category: "Backend",
    image: expenseImg,
    githubLink: repo("Expence-Tracker"),
  },
  {
    title: "Mini Digital Wallet",
    icon: Wallet,
    description: "Digital wallet API to manage balances and transfers with Express.",
    technologies: ["Node.js", "Express"],
    category: "Backend",
    cover: { icons: [HandCoins, ArrowLeftRight, Landmark], from: "#0f172a", to: "#8b5cf6" },
    githubLink: repo("Mini-Digital-Wallet-V2-EXPRESS"),
  },
];

export const portfolio = [...featuredProjects, ...projects];
export const categories = ["All", ...new Set(portfolio.map((p) => p.category))];
