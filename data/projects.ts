/** Full project catalogue — client, freelance and product work. */
import type { Project, ProjectCategory } from "./project-types";

export type { Project, ProjectCategory } from "./project-types";
export { PROJECT_CATEGORIES } from "./project-types";

const W = "/images/work";
const P = "/images/projects";
const S = "/images/sites";

const RAW_PROJECTS: Project[] = [
  /* ───────────────────────── Featured ───────────────────────── */
  {
    slug: "buy4low",
    name: "Buy4Low",
    tagline: "Online shop, built in 2 days",
    description:
      "A live online shop with products, checkout, an admin to run orders, and about 3,200 location pages so customers can find the store on Google.",
    categories: ["E-commerce", "SaaS & Dashboards"],
    status: "Live",
    role: "I built this end to end",
    url: "https://buy4low.com",
    image: `${W}/buy4low.png`,
    gallery: [`${W}/buy4low-2.png`],
    stack: ["Next.js", "NestJS", "MongoDB", "JWT", "Vite", "React", "Vercel"],
    metrics: [
      { value: "~3,200", label: "Location pages" },
      { value: "2 days", label: "Idea to live site" },
      { value: "3 parts", label: "Shop · admin · backend" },
    ],
    architecture: [
      "The shop — product pages and location pages customers can search for",
      "The admin — a dashboard to manage products, orders and customers",
      "The backend — secure login, products and orders",
      "Live as three connected sites you can open independently",
    ],
    highlights: [
      "About 3,200 location pages so the shop shows up in Google",
      "Shoppers browse products, add to cart and check out",
      "An admin screen for products, orders and customers",
      "Went from idea to a live website in two days",
    ],
    caseStudy: {
      client: "Buy4Low",
      industry: "E-commerce",
      problem:
        "The client needed a working store, an admin to run it, and Google visibility across many locations — fast, and without a team.",
      solution:
        "I designed and built the shop, the admin and the backend, then added location pages so customers can find the store when they search.",
      results: ["Live in 2 days", "~3,200 pages that can appear on Google", "Shop, admin and backend as separate live sites"],
    },
  },
  {
    slug: "vellay",
    name: "VELAY",
    tagline: "Book sports venues online",
    description:
      "A multi-tenant booking SaaS for sports venues in Pakistan. Each venue is its own tenant, and owners run courts from a dashboard. Players find venues on a map, pick a time and book — on the web or on their phone.",
    categories: ["Booking & Marketplaces", "SaaS & Dashboards", "Mobile"],
    status: "Live",
    role: "I designed and built this",
    url: "https://vellay.pro",
    image: `${S}/vellay-1.webp`,
    gallery: [`${S}/vellay-2.webp`, `${S}/vellay-3.webp`],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Expo", "TanStack Query", "Zustand", "Google Maps"],
    featured: true,
    metrics: [
      { value: "4", label: "Sports" },
      { value: "30 min", label: "Booking slots" },
      { value: "3 apps", label: "Owner, web and phone" },
    ],
    architecture: [
      "Owner dashboard — multi-tenant, so each venue's staff, schedules and revenue stay separate",
      "Player website — find venues on a map and book a slot",
      "Phone app — the same booking flow on iPhone and Android",
      "Payments — cash, bank transfer, JazzCash and EasyPaisa",
    ],
    highlights: [
      "Owners manage venues, staff and bookings in one dashboard",
      "Players find venues on a map and book 30-minute slots",
      "See revenue and where bookings come from",
      "Pay with cash, bank transfer, JazzCash or EasyPaisa",
    ],
    caseStudy: {
      client: "VELAY",
      industry: "Sports & Recreation",
      problem:
        "Venue owners ran bookings from spreadsheets and phone calls, with no view of revenue — and players had no way to see which courts were free.",
      solution:
        "A two-sided product: an owner dashboard for schedules, staff and money, and player web + phone apps with map search and instant booking.",
      results: ["Bookings and revenue in one place", "Map search across Lahore, Karachi and Islamabad", "Website and phone app for players"],
    },
  },
  {
    slug: "cab-uk",
    name: "Cab.uk",
    tagline: "Book an airport taxi in the UK",
    description:
      "A live booking site for airport taxis across 19 UK airports, 111+ cities and 4,000+ routes. Customers get a fixed price, track their flight, and book in more than one language.",
    categories: ["Booking & Marketplaces", "Websites"],
    status: "Live",
    role: "I designed and built this",
    url: "https://www.ukairporttaxitransfers.co.uk",
    image: `${S}/cab-uk-1.webp`,
    gallery: [`${S}/cab-uk-2.webp`],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    metrics: [
      { value: "4,000+", label: "Bookable routes" },
      { value: "19", label: "UK airports" },
      { value: "111+", label: "Cities covered" },
    ],
    highlights: [
      "Instant fixed-price quotes and route comparison",
      "Live flight tracking that adjusts pickup times automatically",
      "Pages for routes, airports and cities so people find it on Google",
      "Cars from saloon to 8-seater minibus, with secure checkout",
    ],
    caseStudy: {
      client: "Cab.uk",
      industry: "Transport & Travel",
      problem:
        "Needed a UK-wide booking site covering thousands of routes, with instant quotes, more than one language, and Google visibility for every airport.",
      solution:
        "I built a booking site with route comparison, fixed-price checkout, flight tracking, and location pages for 19 airports and 111+ cities.",
      results: ["4,000+ bookable routes live", "19 UK airports covered", "Multi-language site, open 24/7"],
    },
  },
  {
    slug: "court-chuno",
    name: "Court Chuno",
    tagline: "Book a football pitch on your phone",
    description:
      "A phone app where players find futsal courts, book matches and chat live. Built as my Computer Science thesis — you can open it on the web today.",
    categories: ["Mobile", "Booking & Marketplaces"],
    status: "Live",
    role: "I built the app",
    url: "https://court-chuno.web.app",
    image: `${P}/court-chuno.png`,
    stack: ["React Native", "Firebase", "TypeScript", "Firestore", "FCM"],
    metrics: [
      { value: "iOS + Android", label: "One app for both" },
      { value: "Live chat", label: "Between players" },
    ],
    highlights: [
      "Search courts, book a slot and organise a match in one app",
      "Live chat between players",
      "Phone notifications for bookings and matches",
      "Works on iPhone and Android",
    ],
    caseStudy: {
      client: "Court Chuno (thesis)",
      industry: "Sports & Mobile",
      problem: "Futsal players juggled calls and WhatsApp groups to find courts and organise matches.",
      solution:
        "A phone app with sign-in, bookings, live chat and notifications — built once, running on iPhone and Android.",
      results: ["iPhone and Android from one build", "Live player chat", "Full booking flow"],
    },
  },
  {
    slug: "degn",
    name: "DEGN",
    tagline: "Buy and sell crypto on Solana",
    description:
      "A live trading app where people connect a wallet, swap tokens, watch prices and see their portfolio — plus the DEGN marketing website.",
    categories: ["Web3", "SaaS & Dashboards"],
    status: "Live",
    role: "I designed and built this",
    url: "https://degn.app",
    github: "https://github.com/haseebkhan6279",
    image: `${S}/degn-1.webp`,
    gallery: [`${S}/degn-2.webp`],
    stack: ["Next.js", "NestJS", "MongoDB", "Web3.js", "Jupiter API", "JWT", "Recharts"],
    architecture: [
      "The trading screens — connect a wallet, swap tokens, watch charts",
      "The backend — accounts, history and market data",
      "Swaps — routed through Jupiter so users get a live price",
    ],
    highlights: [
      "Buy and sell Solana tokens with a connected wallet",
      "See portfolio value and trading history",
      "Live price charts from more than one source",
      "Secure sign-in and a documented API for the product",
    ],
    caseStudy: {
      client: "DEGN",
      industry: "Web3 / FinTech",
      problem: "Needed a real trading product — wallets, swaps, portfolio tracking and live prices — not a demo.",
      solution:
        "I built the website, the trading screens and the backend, with wallet connect, charts and a live swap flow.",
      results: ["Live Solana trading", "Portfolio and price tracking", "Wallet connect that works"],
    },
  },
  {
    slug: "ostello",
    name: "OSTELLO",
    tagline: "Run a hostel from one system",
    description:
      "A multi-tenant SaaS for hostel operators — each operator and its branches kept separate: a public site that shows which beds are free, an application form for students, and a staff dashboard for occupancy, billing, kitchen, transport and more. Still being built.",
    categories: ["SaaS & Dashboards", "Booking & Marketplaces"],
    status: "In development",
    role: "I led the website and dashboard",
    image: `${W}/ostello.png`,
    gallery: [`${W}/ostello-dashboard.png`, `${W}/ostello-2.png`],
    stack: ["Next.js 16", "React 19", "Vite", "TypeScript", "Tailwind CSS v4", "OpenAPI", "MSW"],
    metrics: [
      { value: "12", label: "Staff modules" },
      { value: "45s", label: "Bed map refresh" },
    ],
    architecture: [
      "Public site — city, branch, floor, room and bed map that anyone can open",
      "Applicant portal — apply, offers and waitlist",
      "Staff dashboard — CRM, occupancy, finance, kitchen, transport and more",
      "Built against a typed contract so the screens can move while the backend is finished",
    ],
    highlights: [
      "Live bed map: vacant, reserved, occupied or blocked, with expected-free dates",
      "Apply in steps: branch, profile, guardian, documents and policy",
      "Staff dashboard covering CRM, occupancy, finance, HR, kitchen and transport",
      "Waitlists never reserve a bed; public pages never show private student data",
    ],
    caseStudy: {
      client: "OSTELLO",
      industry: "Student Housing",
      problem:
        "A growing hostel operator ran leads, occupancy and money across disconnected tools, and applicants could not see real availability.",
      solution:
        "I built the public site, the application flow and a 12-module staff dashboard, so operations and applicants share one picture of the building.",
      results: ["Live availability for applicants", "One dashboard for daily operations", "Screens ready while the backend is finished"],
    },
  },
  {
    slug: "zallo",
    name: "Zallo.ai",
    tagline: "AI receptionist — website, CRM and staff app",
    description:
      "A multi-tenant product suite for an AI receptionist company: the marketing website, a client portal where each clinic sees its own calls, bookings and leads, and a staff phone app. Still being built.",
    categories: ["AI", "SaaS & Dashboards", "Mobile"],
    status: "In development",
    role: "I designed and built this",
    image: `${W}/zallo.png`,
    gallery: [`${W}/zallo-2.png`],
    stack: ["Next.js", "NestJS", "Supabase", "Expo", "React Native", "TypeScript", "Docker"],
    architecture: [
      "Website — explains the AI receptionist and captures demos",
      "CRM — a dashboard for teams to manage leads (each company stays separate)",
      "Staff app — handle calls and leads from a phone",
      "One sign-in shared across the dashboard and the phone app",
    ],
    highlights: [
      "Marketing site for the AI receptionist product",
      "Multi-tenant client portal — each clinic only sees its own calls and leads",
      "Staff phone app for calls and follow-up on the go",
      "Same login on the dashboard and the phone app",
    ],
  },

  /* ───────────────────────── More work ───────────────────────── */
  {
    slug: "atlantic-devices",
    name: "Atlantic Devices",
    tagline: "Buy and sell phones in the UK",
    description:
      "A UK marketplace to sell phones with freepost and a locked quote, buy graded stock, and use trade credit — plus a staff system for stock, purchase orders and invoices. Still being built.",
    categories: ["E-commerce", "SaaS & Dashboards"],
    status: "In development",
    role: "I designed and built this",
    image: `${W}/atlantic-devices.png`,
    gallery: [`${W}/atlantic-devices-2.png`],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Supabase", "JWT"],
    architecture: [
      "Marketplace — buy and sell phones on the public site",
      "Staff dashboard — stock, purchase orders and invoices",
      "Backend — secure logins and order records",
    ],
    highlights: [
      "Sell a phone with a locked quote and freepost",
      "Buy graded, certified stock with a trade-credit wallet",
      "Staff tools for stock, suppliers, returns and shipping",
      "Invoices in two currencies for international trade",
    ],
  },
  {
    slug: "manpowerhub",
    name: "ManpowerHub",
    tagline: "Staffing software for agencies",
    description:
      "Multi-tenant SaaS for manpower agencies, already running in production for Rukn Al Rayan, a UAE contractor, on its own domain. One approved timesheet drives both payroll and invoicing, with each agency kept separate.",
    categories: ["SaaS & Dashboards"],
    status: "Live",
    role: "I designed and built this",
    url: "https://mp.tekvers.com",
    image: `${S}/manpowerhub-1.webp`,
    gallery: [`${S}/manpowerhub-2.webp`],
    stack: ["Next.js 15", "NestJS", "PostgreSQL", "Redis", "Docker", "Stripe", "Tailwind CSS v4"],
    architecture: [
      "Public site plus portals for the agency, clients, workers and suppliers",
      "Admin and client dashboards with secure sign-in",
      "Multi-tenant — each agency's data stays separate, on its own domain",
      "Plans and billing for monthly or yearly subscriptions",
    ],
    highlights: [
      "Live with Rukn Al Rayan (UAE) for sales, clients, workers and deployments",
      "Track workers, documents, deployments and invoices",
      "One approved timesheet feeds payroll and invoicing",
      "A log of every approval and admin action",
      "Pricing with a signup wizard",
    ],
  },
  {
    slug: "hostelos",
    name: "Tekvers HMS",
    tagline: "Hostel software — product website",
    description:
      "Marketing site for hostel management software: admissions, beds, billing, maintenance and security in one product — with a live bed-map demo on the homepage.",
    categories: ["SaaS & Dashboards", "Websites"],
    status: "Live",
    role: "I built the website",
    url: "https://hms.tekvers.com",
    image: `${S}/tekvers-hms-1.webp`,
    gallery: [`${S}/tekvers-hms-2.webp`],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "CSS animation"],
    highlights: [
      "Animated product demo: floor-by-floor bed map with live activity",
      "Pages for product, solutions, pricing, security and integrations",
      "A clear story of how operators go live",
      "Search-ready pages and sitemap included",
    ],
  },
  {
    slug: "voxdesk",
    name: "Voxdesk",
    tagline: "AI receptionist — marketing website",
    description:
      "A website built to book partner demos for a white-label AI receptionist — clear pages, motion, and a brand switcher that shows the product in different colours.",
    categories: ["AI", "Websites"],
    status: "Client delivery",
    role: "I built the website",
    image: `${W}/voxdesk.png`,
    gallery: [`${W}/voxdesk-2.png`],
    stack: ["Next.js 16", "TypeScript", "GSAP", "Lenis", "Framer Motion", "Embla"],
    featured: true,
    highlights: [
      "Scroll stories, a horizontal gallery and stacking cards",
      "Live brand switcher showing the white-label dashboard",
      "Motion that stays smooth on phones",
      "All copy in one place so marketing can edit safely",
    ],
  },
  {
    slug: "aureon-lims",
    name: "Tekvers LIMS",
    tagline: "Lab software — marketing website",
    description:
      "A website for an enterprise lab system, written carefully for regulated buyers, with a clear path to request a demo.",
    categories: ["Websites", "SaaS & Dashboards"],
    status: "Live",
    role: "I built the website",
    url: "https://lims.tekvers.com",
    image: `${S}/tekvers-lims-1.webp`,
    gallery: [`${S}/tekvers-lims-2.webp`],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Product, solutions and compliance pages for regulated labs",
      "Demo request and lead capture",
      "Brand settings in one place for fast relaunches",
      "Pages structured so they can appear on Google",
    ],
  },
  {
    slug: "auto-trading-bot",
    name: "Signal Trading Bot",
    tagline: "Discord signals that trade on Binance",
    description:
      "A bot that reads trade signals from Discord and places them on Binance, with risk limits, plus a dashboard to watch it.",
    categories: ["AI", "SaaS & Dashboards"],
    status: "Client delivery",
    role: "I built the backend",
    image: `${W}/trading-bot.png`,
    stack: ["Node.js", "discord.js", "Binance API", "PostgreSQL", "Redis", "Prisma", "Docker", "Next.js"],
    architecture: [
      "Bot — reads Discord and places orders on Binance",
      "Shared settings for risk, status and channels",
      "Dashboard — watch trades and change settings",
    ],
    highlights: [
      "Turns Discord signals into orders automatically",
      "Risk limits, plus demo and live modes",
      "Dashboard talks to the bot without sharing keys",
      "Keys are never given withdrawal permission",
    ],
  },
  {
    slug: "hajar",
    name: "HAJAR",
    tagline: "Couture shop and admin",
    description:
      "A white-and-gold online shop for a Pakistani couture label, with an admin for collections, products and orders.",
    categories: ["E-commerce"],
    status: "Live",
    role: "I designed and built this",
    url: "https://hajar.pk",
    image: `${S}/hajar-1.webp`,
    gallery: [`${S}/hajar-2.webp`],
    stack: ["Next.js 15", "NestJS", "MongoDB", "Cloudinary", "TanStack Query", "ApexCharts"],
    architecture: [
      "The shop — collections, products and checkout",
      "The admin — manage collections, products and orders",
      "The backend — logins, images and order records",
    ],
    highlights: [
      "Collection-led luxury shop",
      "Admin for collections, products and orders",
      "Image uploads for product photography",
      "Collections can be edited from the dashboard",
    ],
  },
  {
    slug: "reworrked",
    name: "REWORRKED",
    tagline: "Premium caps shop",
    description:
      "A dark, editorial online shop and admin for a premium cap brand.",
    categories: ["E-commerce"],
    status: "Client delivery",
    role: "I designed and built this",
    image: `${W}/reworrked.png`,
    gallery: [`${W}/reworrked-2.png`],
    stack: ["Next.js 16", "NestJS", "MongoDB", "Cloudinary", "TanStack Query"],
    highlights: [
      "Brand-led product pages and collections",
      "Admin with charts and order management",
      "Colours and type documented for design handoff",
      "Shop and admin as separate live sites",
    ],
  },
  {
    slug: "s-oil",
    name: "S-Oil Lubricants",
    tagline: "Company site, catalogue and CMS",
    description:
      "Company website for a lubricants brand. Products and blog posts are managed from an admin dashboard.",
    categories: ["Websites", "SaaS & Dashboards"],
    status: "Live",
    role: "I designed and built this",
    url: "https://s-oil-corporate.vercel.app",
    image: `${W}/soil.png`,
    gallery: [`${W}/soil-2.png`],
    stack: ["Next.js 16", "React 19", "NestJS 11", "MongoDB", "JWT", "Vite"],
    highlights: [
      "Product catalogue and blog managed from the admin",
      "Secure login for the content team",
      "Starter content so the site is not empty on day one",
      "Fast marketing pages",
    ],
  },
  {
    slug: "splendid",
    name: "Splendid",
    tagline: "Car engine seal catalogue",
    description:
      "A catalogue shop for precision car engine seals in Pakistan, with an admin to manage products.",
    categories: ["E-commerce"],
    status: "Client delivery",
    role: "I designed and built this",
    image: `${W}/splendid.png`,
    gallery: [`${W}/splendid-2.png`],
    stack: ["Next.js 16", "NestJS 11", "MongoDB", "Cloudinary", "ApexCharts"],
    highlights: [
      "Searchable seal catalogue with specs",
      "Admin with sales charts",
      "Product image management",
      "Clear layout for technical buyers",
    ],
  },
  {
    slug: "dongsung",
    name: "Dongsung Chemicals",
    tagline: "Research and formulation laboratory",
    description:
      "Company site for a chemical research lab — capabilities, research areas, and a clear research → formulate → test → refine story.",
    categories: ["Websites"],
    status: "Client delivery",
    role: "I built the website",
    image: `${W}/dongsung.png`,
    gallery: [`${W}/dongsung-2.png`],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Laboratory and research-area pages",
      "A process story for technical buyers",
      "Editorial type that feels like a lab brand",
      "Contact and enquiry forms",
    ],
  },
  {
    slug: "gt-estate",
    name: "GT Estate",
    tagline: "Real estate website and dashboard",
    description:
      "Company site for residential and commercial plot investments. Projects and gallery are managed from an admin and shown on the live site.",
    categories: ["Websites", "SaaS & Dashboards"],
    status: "Live",
    role: "I designed and built this",
    url: "https://gtestates.com.pk/",
    image: `${S}/gt-estate-1.webp`,
    gallery: [`${S}/gt-estate-2.webp`, `${S}/gt-estate-3.webp`],
    featured: true,
    stack: ["Next.js", "Express", "GSAP", "Lenis", "Framer Motion", "Swiper"],
    highlights: [
      "Projects and gallery loaded from the admin",
      "Enquiry form and careers CV applications",
      "A motion-led homepage on desktop",
      "Admin dashboard for content",
    ],
  },
  {
    slug: "flex-fuel",
    name: "Flex Fuel",
    tagline: "Gym platform with an AI coach",
    description: "A fitness site that brings workouts, trainer programs and an AI assistant for diet and training into one place.",
    categories: ["AI", "SaaS & Dashboards"],
    status: "Live",
    role: "I designed and built this",
    url: "https://frontend-repo-umber.vercel.app",
    image: `${P}/flex-fuel.jpeg`,
    mediaFit: "contain",
    stack: ["React", "Node.js", "AI Chatbot", "Tailwind CSS"],
    highlights: [
      "AI chat for fitness and diet guidance",
      "Workouts, programs and progress tracking",
      "Trainer dashboards and member chat",
      "Works on desktop and phone",
    ],
  },
  {
    slug: "dispatching",
    name: "Freights Logistic",
    tagline: "Truck dispatching services",
    description: "Dispatch company site for 24/7 support, load booking and compliance services.",
    categories: ["Websites"],
    status: "Live",
    role: "I built the website",
    url: "https://freightslogistic.com",
    image: `${P}/dispatching-company-website.png`,
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    highlights: ["Load booking", "Carrier setup and compliance", "Pricing and FAQ", "Contact forms"],
  },
  {
    slug: "hb-sub-noor",
    name: "HB Sub Noor",
    tagline: "Packaging and strapping manufacturer",
    description: "Industrial manufacturer site with a product catalogue, quality standards and quote forms.",
    categories: ["Websites"],
    status: "Live",
    role: "I built the website",
    url: "https://hbsubnoor.com",
    image: `${P}/hb-sub-noor.png`,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: ["Product catalogue", "Certifications", "Quote forms", "Technical enquiries"],
  },
  {
    slug: "softlogix",
    name: "Softlogix",
    tagline: "Tax consultancy and trading",
    description: "Company site with consultation requests, quotes and service pages.",
    categories: ["Websites"],
    status: "Client delivery",
    role: "I built the website",
    // Site was unreachable on 2026-12-30. Restore url: "https://softlogixconsultancy.com" and status "Live" when it is back.
    image: `${P}/softlogix.png`,
    stack: ["Next.js", "React", "Tailwind CSS"],
    highlights: ["Consultation requests", "Industries served", "Team profiles", "Contact forms"],
  },
  {
    slug: "ibs",
    name: "IBS Exports",
    tagline: "Fruit and vegetable exporter",
    description: "Export trading site showcasing fresh produce and quote forms for international buyers.",
    categories: ["Websites"],
    status: "Live",
    role: "I built the website",
    url: "https://ibs-jade.vercel.app",
    image: `${P}/ibs.png`,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: ["Product catalogue", "Quality standards", "Buyer enquiries", "Pages structured for Google"],
  },
  {
    slug: "tekvers",
    name: "Tekvers",
    tagline: "Software company website",
    description: "Agency site for software and AI services with a portfolio, services and FAQ.",
    categories: ["Websites"],
    status: "Live",
    role: "I built the website",
    url: "https://tekvers.com",
    image: `${P}/tekvers.png`,
    stack: ["Next.js", "React", "Node.js"],
    highlights: ["Services and portfolio", "Tools used", "FAQ", "Scroll animations"],
  },
  /* ───────────────────────── Tekvers products and recent client work ───────────────────────── */
  {
    slug: "getyourstorelive",
    name: "GetYourStoreLive",
    tagline: "Launch an online store without code",
    description:
      "A platform where any shop can open its own online store: pick a look, add products and take orders on its own domain, with card payments or cash on delivery.",
    categories: ["E-commerce", "SaaS & Dashboards"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://getyourstorelive.com",
    image: `${S}/getyourstorelive-1.webp`,
    gallery: [`${S}/getyourstorelive-2.webp`, `${S}/getyourstorelive-3.webp`],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Stripe", "Claude API", "GSAP", "Docker"],
    featured: true,
    architecture: [
      "Storefront — one app that serves every shop on its own domain",
      "Dashboard — owners manage products, orders and design",
      "API — picks the right store from the web address, so shops stay separate",
      "Website — explains the product and signs new shops up",
    ],
    highlights: [
      "Each shop gets its own design, products and web address",
      "Card payments through Stripe, or cash on delivery",
      "Import products from a spreadsheet, with AI matching the columns",
      "HTTPS is set up automatically for every store",
    ],
  },
  {
    slug: "tekvers-tms",
    name: "Tekvers TMS",
    tagline: "Tasks, checklists and chat for operations teams",
    description:
      "Software for maintenance and plant teams. Supervisors assign work, technicians complete checklists with photos and signatures on their phone, and managers see what is late.",
    categories: ["SaaS & Dashboards", "Mobile"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://tms.tekvers.com",
    image: `${S}/tekvers-tms-1.webp`,
    gallery: [`${S}/tekvers-tms-2.webp`, `${S}/tekvers-tms-3.webp`],
    stack: ["Next.js", "React Native", "Expo", "Go", "GraphQL", "PostgreSQL", "Prisma"],
    featured: true,
    architecture: [
      "Web app — sites, people, roles, assets and reports",
      "Phone app — tasks, checklists, chat and notifications",
      "API — Go and GraphQL, shared by the web and phone apps",
      "Data — each company is kept separate inside PostgreSQL",
    ],
    highlights: [
      "Tasks with milestones, approvals and delay tracking",
      "On-site checklists with photos and signatures",
      "Team chat and announcements next to the work",
      "Android app plus a full web dashboard",
    ],
  },
  {
    slug: "tekvers-erp",
    name: "Tekvers ERP",
    tagline: "One system for the whole business",
    description:
      "An ERP that connects sales, stock, purchasing, manufacturing, finance, HR and payroll, so an order moves from first enquiry to posted invoice without being typed twice.",
    categories: ["SaaS & Dashboards"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://erp.tekvers.com",
    image: `${S}/tekvers-erp-1.webp`,
    gallery: [`${S}/tekvers-erp-2.webp`, `${S}/tekvers-erp-3.webp`],
    stack: ["React", "TypeScript", "Vite", "TanStack Query", "Recharts", "Next.js", "Three.js"],
    featured: true,
    metrics: [
      { value: "12", label: "Modules" },
      { value: "181", label: "Screens" },
    ],
    highlights: [
      "Quotation, sales order, production, dispatch and invoice in one chain",
      "Posted invoices go straight to the ledger",
      "Screens are described as data, so new ones are quick to add",
      "Demo data you can explore from the website",
    ],
  },
  {
    slug: "field-sales",
    name: "Tekvers Field Sales",
    tagline: "Tells sales reps what to do at every shop",
    description:
      "An app for companies that sell through shops. Reps count stock and take orders, even without signal, and the system suggests what to order and which shops need attention.",
    categories: ["SaaS & Dashboards", "Mobile"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://fieldsales.tekvers.com",
    image: `${S}/field-sales-1.webp`,
    gallery: [`${S}/field-sales-2.webp`],
    stack: ["React Native", "Expo", "Go", "GraphQL", "React", "SQLite", "Leaflet"],
    highlights: [
      "Works offline and syncs when signal returns",
      "Suggested order for each shop, based on its own sales",
      "Follow an order from booking to delivery",
      "Manager portal for routes, distributors and targets",
    ],
  },
  {
    slug: "buildos",
    name: "BuildOS",
    tagline: "Construction project management",
    description:
      "A platform for builders that joins projects, purchasing, stores, subcontractors and accounts, with a phone app for the site team. The website is live; the platform is still being built.",
    categories: ["SaaS & Dashboards", "Mobile"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://pms.tekvers.com",
    image: `${S}/buildos-1.webp`,
    gallery: [`${S}/buildos-2.webp`],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Expo", "Docker"],
    highlights: [
      "Portals for the builder, its customers and its subcontractors",
      "Purchasing, stock and accounts share the same records",
      "Phone app for the crew on site",
      "Each company's data is kept separate",
    ],
  },
  {
    slug: "mugs-and-bottles",
    name: "Mugs & Bottles",
    tagline: "Homeware shop delivering across Pakistan",
    description:
      "An online shop for tumblers, lunch boxes, beauty organisers and stationery, with cash on delivery nationwide and landing pages for the top 100 cities.",
    categories: ["E-commerce"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://mugsandbottles.pk",
    image: `${S}/mugs-and-bottles-1.webp`,
    gallery: [`${S}/mugs-and-bottles-2.webp`],
    stack: ["Next.js", "NestJS", "Supabase", "PostgreSQL", "Tailwind CSS"],
    highlights: ["Cash on delivery", "Local pages for 100 cities", "Departments, search and collections", "Built to be found on Google"],
  },
  {
    slug: "exalted",
    name: "Exalted",
    tagline: "Industrial coding and packing equipment",
    description:
      "Company site and catalogue for a supplier of coding, inspection, labelling and pharma track-and-trace machines, with offices in Lahore and Karachi.",
    categories: ["Websites"],
    status: "Live",
    role: "Built with a teammate",
    url: "https://www.exalted.com.pk",
    image: `${S}/exalted-1.webp`,
    gallery: [`${S}/exalted-2.webp`],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "GSAP"],
    highlights: ["About 31 products with their own pages", "Pages by solution, industry and technology", "Built-in visitor analytics", "Enquiries by email and WhatsApp"],
  },
  {
    slug: "colorwings",
    name: "Colorwings",
    tagline: "Design, printing and packaging studio",
    description: "Company site for a Lahore printing and packaging studio, covering its services, clients and team.",
    categories: ["Websites"],
    status: "Client delivery",
    role: "Built with a teammate",
    // Site times out often. When its hosting is fixed, set status to "Live" and restore: url: "https://thecolorwings.com",
    image: `${S}/colorwings-1.webp`,
    gallery: [`${S}/colorwings-2.webp`],
    stack: ["Next.js", "GSAP", "Lenis", "TypeScript"],
    highlights: ["Service and client pages", "Scroll-led motion", "WhatsApp enquiries", "Structured data for search engines"],
  },
  {
    slug: "veltrix",
    name: "Veltrix Labs",
    tagline: "Product studio website",
    description: "A dark, motion-led site for a product studio, with case studies, services and a call booking path.",
    categories: ["Websites"],
    status: "Live",
    role: "I designed and built this",
    url: "https://veltrixlabs.live",
    image: `${S}/veltrix-1.webp`,
    gallery: [`${S}/veltrix-2.webp`],
    stack: ["Next.js 16", "GSAP", "Lenis", "Motion", "Swiper"],
    highlights: ["Filterable case studies", "Scroll and particle animation", "Services and process pages", "Call booking path"],
  },
];

/** Recorded previews in public/videos/<slug>.webm → second where real content starts (skips page-load frames). */
const VIDEO_START: Record<string, number> = {
  "atlantic-devices": 1.5,
  "buy4low": 1.5,
  "cab-uk": 1.5,
  "court-chuno": 1,
  "degn": 4,
  "gt-estate": 4,
  "hajar": 3.5,
  "manpowerhub": 2,
  "ostello": 1.5,
  "reworrked": 5,
  "s-oil": 1,
  "splendid": 3,
  "voxdesk": 8,
  "zallo": 8,
};
const PORTRAIT = new Set(["court-chuno"]);

/** Display order, strongest interface first. Anything not listed keeps its catalogue order after these. */
const ORDER = [
  "getyourstorelive", "tekvers-tms", "vellay", "gt-estate", "voxdesk", "tekvers-erp",
  "zallo", "hajar", "ostello", "field-sales", "reworrked", "buildos", "aureon-lims", "cab-uk", "veltrix",
  "mugs-and-bottles", "manpowerhub", "hostelos", "splendid", "degn", "court-chuno", "atlantic-devices", "s-oil",
];

/** Each project's own colour: fills its scene on the home page and its case study header. */
const TINTS: Record<string, { bg: string; ink?: boolean }> = {
  getyourstorelive: { bg: "#0f5a45" },
  "tekvers-tms": { bg: "#2036e8" },
  vellay: { bg: "#a9efc3", ink: true },
  "gt-estate": { bg: "#dca935", ink: true },
  voxdesk: { bg: "#b8431c" },
  "tekvers-erp": { bg: "#15173f" },
  zallo: { bg: "#1d4a3d" },
  hajar: { bg: "#d9c3cf", ink: true },
  ostello: { bg: "#5a3a26" },
  "field-sales": { bg: "#12183a" },
  reworrked: { bg: "#2b2622" },
  buildos: { bg: "#f08a2b", ink: true },
  "aureon-lims": { bg: "#3a2fb0" },
  "cab-uk": { bg: "#f0bd1c", ink: true },
  veltrix: { bg: "#102a52" },
  "mugs-and-bottles": { bg: "#24507a" },
  manpowerhub: { bg: "#2563eb" },
  hostelos: { bg: "#0f4a48" },
  splendid: { bg: "#8f1717" },
  degn: { bg: "#8a1466" },
  "court-chuno": { bg: "#14693a" },
  "atlantic-devices": { bg: "#ecd9b4", ink: true },
  "s-oil": { bg: "#e6b120", ink: true },
};
const DEFAULT_TINT = { bg: "#2b2bff" };

const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const PROJECTS: Project[] = RAW_PROJECTS.map((p) => ({
  ...p,
  tint: TINTS[p.slug] ?? DEFAULT_TINT,
  ...(p.slug in VIDEO_START
    ? { video: `/videos/${p.slug}.webm`, videoStart: VIDEO_START[p.slug], videoPortrait: PORTRAIT.has(p.slug) }
    : {}),
})).sort((a, b) => rank(a.slug) - rank(b.slug));

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

/** Home page groups. Every project appears once, under its main category. */
export const PROJECT_GROUPS: { title: string; blurb: string; filter: ProjectCategory; projects: Project[] }[] = (
  [
    ["SaaS & dashboards", "Systems that teams log into every day.", ["SaaS & Dashboards"]],
    ["Online stores", "Shops with checkout, and the admin behind them.", ["E-commerce"]],
    ["Booking, mobile & Web3", "Venues, taxis, phone apps and trading.", ["Booking & Marketplaces", "Mobile", "Web3"]],
    ["AI products", "Receptionists, coaches and trading bots.", ["AI"]],
    ["Company websites", "Sites that explain a business and bring enquiries.", ["Websites"]],
  ] as [string, string, ProjectCategory[]][]
).map(([title, blurb, cats]) => ({
  title,
  blurb,
  filter: cats[0],
  projects: PROJECTS.filter((p) => cats.includes(p.categories[0])),
}));

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}

export function projectsIn(category: ProjectCategory | "All") {
  return category === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(category));
}
