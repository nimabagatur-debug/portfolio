/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this one file to update the whole website.
 *
 *  Text wrapped in [square brackets] is a placeholder. On the site
 *  it is shown with a dashed underline so you can spot what still
 *  needs real information. Replace the brackets with your own text.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Nyambaatar Sersendemid",
  shortName: "Nyambaatar",
  initials: "NS",
  handle: "nyambaatar", // shown in the terminal card on the home screen
  title: "Transmission Engineer",
  industry: "Telecommunications / ICT",
  careerStart: 2005,
  location: "Ulaanbaatar, Mongolia",
  employer: "Mobicom Corporation LLC",
  employerSince: 2013,

  // Used for SEO, Open Graph and the sitemap. Change after deploying.
  url: "https://www.nyambaatar.net",

  tagline: "Keeping a country's light paths running.",
  intro:
    "I deploy, configure and maintain the transmission networks that carry Mongolia's mobile and data traffic — OTN/WDM backbones, PTN, microwave and optical fiber. My career started in 2005, spanning equipment vendors Huawei and ZTE, and since 2013 the operator side at Mobicom.",

  email: "nyambaatar@mobicom.mn",
  linkedin: "https://www.linkedin.com/in/[your-profile]",
  phone: "+976 9409 1031", // leave empty ("") to hide
  cvFile: "/cv.pdf", // replace public/cv.pdf to update the downloadable CV

  /**
   * Contact form delivery. Leave empty to open the visitor's email
   * app (mailto). To receive messages directly, create a free form at
   * formspree.io and paste its endpoint here, e.g.
   * "https://formspree.io/f/abcdwxyz".
   */
  formEndpoint: "",

  // Optional portrait: put a file in /public (e.g. /portrait.jpg) and set the path.
  portrait: "",
};

export const heroHighlights = [
  "OTN / WDM backbone",
  "PTN Ethernet services",
  "Microwave links",
  "Optical fiber networks",
  "Huawei · ZTE background",
];

export const about = {
  bio: [
    "I am a transmission engineer with more than twenty years in telecommunications, holding bachelor's and master's degrees in telecommunications from the Mongolian University of Science and Technology (MUST).",
    "My career has covered both sides of the industry: first at the equipment vendors Huawei and ZTE, deploying core, access, SDH, WDM and PTN products, and since 2013 at Mobicom Corporation, Mongolia's leading operator.",
    "In Mobicom's Transmission Engineering team I work on operation and deployment of the OTN/WDM, PTN and microwave networks — from commissioning and configuration to fault diagnosis and coordination with vendors.",
  ],
  philosophy: [
    {
      title: "Design for the failure",
      text: "Every fiber will be cut eventually. A transmission network is only as good as its protection paths and how fast service is restored.",
    },
    {
      title: "Get the power levels right",
      text: "Most optical problems start in the link budget. Careful power and amplifier planning prevents faults before they happen.",
    },
    {
      title: "Know both sides",
      text: "Having worked at two equipment vendors and an operator, I know how to work with vendor teams to get problems solved quickly.",
    },
  ],
};

export type TimelineItem = {
  period: string;
  title: string;
  org?: string;
  text: string;
  current?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    period: "2000 – 2005",
    title: "Bachelor's and Master of Engineering, Telecommunications",
    org: "Mongolian University of Science and Technology (MUST)",
    text: "Bachelor's degree 2000 – 2004, master's degree 2004 – 2005.",
  },
  {
    period: "2005 – 2006",
    title: "Teaching Assistant",
    org: "Mongolian University of Science and Technology (MUST)",
    text: "Assisted a professor in telecommunications courses: [lectures, labs, grading].",
  },
  {
    period: "2006 – 2009",
    title: "Network Engineer",
    org: "Huawei Technologies, Mongolia Representative Office",
    text: "Project deployment of core network, access network, SDH and WDM products.",
  },
  {
    period: "2009 – 2013",
    title: "Network Engineer",
    org: "ZTE Mongolia LLC",
    text: "Operation, maintenance and project deployment of ZTE WDM and PTN products.",
  },
  {
    period: "2013 – Today",
    title: "Transmission Engineer",
    org: "Mobicom Corporation LLC",
    text: "Operation and deployment engineer in the Transmission Engineering team, responsible for the OTN/WDM, PTN and microwave networks.",
    current: true,
  },
];

export const careerHighlights = [
  "20+ years in telecommunications, since 2005",
  "Vendor experience at Huawei (2006 – 2009) and ZTE (2009 – 2013)",
  "Transmission Engineer at Mobicom since 2013",
  "Backbone DWDM/OTN deployment, commissioning and power planning",
  "PTN node integration and Ethernet service provisioning",
  "Led an OTN/WDM expansion for international optical interconnection",
];

/* ── Technical expertise ───────────────────────────────────── */

export type SkillGroup = {
  id: string;
  name: string;
  layer: string; // shown in the stack visualisation
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ops",
    name: "Operations & Coordination",
    layer: "Operations",
    summary: "Keeping a live network healthy, changing it safely, and working with vendors and partner carriers.",
    skills: [
      "Fault diagnosis",
      "Troubleshooting",
      "Change management",
      "Site power design",
      "Vendor management",
      "International interconnection",
    ],
  },
  {
    id: "nms",
    name: "Network Management",
    layer: "Management · NMS / DCN",
    summary: "Operating the management systems that see and control the transmission network.",
    skills: ["NMS operation", "Network monitoring", "DCN design"],
  },
  {
    id: "ptn",
    name: "PTN",
    layer: "Packet transport",
    summary: "Packet transport network configuration, Ethernet service provisioning and route planning.",
    skills: [
      "PTN node deployment",
      "Point-to-point Ethernet",
      "Multipoint Ethernet",
      "Route planning",
      "Service troubleshooting",
    ],
  },
  {
    id: "mw",
    name: "Microwave",
    layer: "Radio transport",
    summary: "Microwave link planning, installation, commissioning and maintenance.",
    skills: ["Link planning", "Installation & alignment", "Commissioning", "Maintenance & fault repair"],
  },
  {
    id: "otn",
    name: "OTN / WDM",
    layer: "L0–L1 · Optical transport",
    summary: "Backbone DWDM/OTN systems, OADM and line amplifier design, link budget and power level planning.",
    skills: [
      "DWDM / OTN backbone",
      "OADM design",
      "Line amplifier design",
      "Link budget",
      "Optical power planning",
      "Wavelength & service config",
    ],
  },
  {
    id: "fiber",
    name: "Optical Fiber Networks",
    layer: "Physical · Fiber plant",
    summary: "Fiber network planning, testing and fault location.",
    skills: ["Fiber network planning", "Fiber testing", "Fault location"],
  },
];

/* ── Projects ──────────────────────────────────────────────── */

export type Project = {
  id: string;
  title: string;
  summary: string;
  scope: string[];
  tags: string[];
  role: string;
  period: string;
  outcome: string; // keep factual — leave as placeholder until you add verified results
};

export const projects: Project[] = [
  {
    id: "intl-interconnect",
    title: "International optical interconnection",
    summary:
      "Led an OTN/WDM expansion for international optical interconnection with a neighboring carrier.",
    scope: [
      "OTN/WDM expansion design and deployment",
      "Resolved network management, configuration and optical power issues",
      "Coordination with the partner carrier and the equipment vendor",
    ],
    tags: ["OTN/WDM", "Interconnect", "Optical power"],
    role: "Lead engineer",
    period: "[Year]",
    outcome: "[Add a result you are allowed to share]",
  },
  {
    id: "backbone-otn",
    title: "Backbone DWDM/OTN network",
    summary:
      "Deployment, commissioning and operation of Mobicom's backbone DWDM/OTN systems.",
    scope: [
      "Deploying and commissioning DWDM/OTN systems",
      "Configuring wavelengths and services",
      "Planning optical power levels and amplifier settings",
      "Resolving network faults",
    ],
    tags: ["OTN/WDM", "Optical power"],
    role: "Operation and deployment engineer",
    period: "2013 – Present",
    outcome: "[Add a result you are allowed to share]",
  },
  {
    id: "ptn",
    title: "PTN network and Ethernet services",
    summary:
      "Deployment and integration of PTN nodes, carrying point-to-point and multipoint Ethernet services.",
    scope: [
      "Deploying and integrating PTN nodes",
      "Provisioning and maintaining Ethernet services",
      "Route planning and service troubleshooting",
    ],
    tags: ["PTN", "Ethernet"],
    role: "Operation and deployment engineer",
    period: "2013 – Present",
    outcome: "[Add a result you are allowed to share]",
  },
  {
    id: "microwave",
    title: "Microwave transmission links",
    summary: "Installation, alignment, commissioning and maintenance of microwave links.",
    scope: [
      "Installing and aligning microwave links",
      "Commissioning and maintenance",
      "Resolving link and equipment faults",
    ],
    tags: ["Microwave"],
    role: "Operation and deployment engineer",
    period: "2013 – Present",
    outcome: "[Add a result you are allowed to share]",
  },
  {
    id: "zte",
    title: "ZTE WDM and PTN projects",
    summary: "Operation, maintenance and project deployment of ZTE WDM and PTN products.",
    scope: ["WDM and PTN project deployment", "Operation and maintenance", "[Key customers and projects]"],
    tags: ["ZTE", "OTN/WDM", "PTN"],
    role: "Network Engineer, ZTE Mongolia LLC",
    period: "2009 – 2013",
    outcome: "[Add a result you are allowed to share]",
  },
  {
    id: "huawei",
    title: "Huawei core, access, SDH and WDM deployments",
    summary: "Project deployment of Huawei core network, access network, SDH and WDM products.",
    scope: ["Core and access network deployment", "SDH and WDM deployment", "[Key customers and projects]"],
    tags: ["Huawei", "SDH", "OTN/WDM"],
    role: "Network Engineer, Huawei Technologies Mongolia",
    period: "2006 – 2009",
    outcome: "[Add a result you are allowed to share]",
  },
];

// Technologies offered as filter buttons above the project cards.
export const projectFilters = ["OTN/WDM", "PTN", "Microwave", "SDH", "Interconnect", "Huawei", "ZTE"];

/* ── Web & app projects (personal builds) ───────────────────── */

export type WebProject = {
  id: string;
  name: string;
  tagline: string;
  outline: string;
  features: string[];
  tech: string[];
  status: string; // e.g. "Live", "In development", "Prototype", "Internal tool"
  link: string; // full URL, e.g. "https://booknook-mn.vercel.app" — leave "" until ready
  hidden?: boolean; // true = not shown on the site (e.g. until launch)
  /**
   * Set this if the project also runs inside your site's Toolkit page,
   * at www.nyambaatar.net/toolkit/<slug>/. Add the same slug to next.config.mjs.
   */
  toolkit?: { slug: string; category: "Simulators" | "Tools" };
};

export const webProjects: WebProject[] = [
  {
    id: "wdm-simulator",
    name: "WDM Simulator",
    tagline: "DWDM optical network lab",
    outline:
      "Build a DWDM network from OTM, OADM and OLA nodes joined by fiber pairs, add wavelength services, and watch per-channel power, OSNR and alarms respond. Measure with an OSA and OTDR, replay alarms step by step, and work through troubleshooting missions.",
    features: [
      "10G / 100G / 200G services with 1+1 protection",
      "Patch boards and OTUs inside each node",
      "Per-channel power, OSNR and correlated alarms",
      "OSA and OTDR measurements",
      "Alarm replay and troubleshooting missions",
    ],
    tech: ["WDM", "OTN", "Simulator"],
    status: "Live",
    link: "https://wdm-simulator.vercel.app",
    toolkit: { slug: "wdm", category: "Simulators" },
  },
  {
    id: "ptn-simulator",
    name: "PTN Simulator",
    tagline: "Packet transport (MPLS-TP) lab",
    outline:
      "Build a PTN network and create E-Line, E-Tree and E-LAN services, including VLAN-based EV- services. Cut fibers or power off network elements and follow the effect through the physical, tunnel, pseudowire and service layers.",
    features: [
      "E-Line, E-Tree, E-LAN and EV- services",
      "Fault injection: fiber cuts and NE power-off",
      "Layered view: physical, tunnel, PW, service",
      "1:1 APS protection switching and WTR",
      "CLI with a built-in command and alarm guide",
    ],
    tech: ["PTN", "MPLS-TP", "Simulator"],
    status: "Live",
    link: "https://ptn-simulator.vercel.app",
    toolkit: { slug: "ptn", category: "Simulators" },
  },
  {
    id: "ip-simulator",
    name: "IP Network Simulator",
    tagline: "Routers, switches and OSPF",
    outline:
      "A browser-based IP lab in the spirit of Packet Tracer: drag routers, switches, PCs and servers onto a canvas, cable them, and configure them through a Cisco- or Huawei-style CLI. Test with ping and traceroute and follow every packet.",
    features: [
      "100M / 1GE / 10GE links",
      "CLI with command modes, static routes and OSPF",
      "Animated ping and traceroute",
      "Wireshark-style trace of ARP and frames",
      "Commissioning and troubleshooting tasks",
    ],
    tech: ["IP", "OSPF", "Simulator"],
    status: "Live",
    link: "https://ip-network.vercel.app",
    toolkit: { slug: "ip", category: "Simulators" },
  },
  {
    id: "mobile-simulator",
    name: "Mobile Network Simulator",
    tagline: "Radio access and core",
    outline: "A simulator for mobile networks, in the same family as the WDM, PTN and IP simulators.",
    features: ["Radio access and core network", "Same hands-on style as the other simulators"],
    tech: ["Mobile", "Simulator"],
    status: "Coming soon",
    link: "",
  },
  {
    id: "handwriting",
    name: "Гар бичиг · Handwriting",
    tagline: "Typed text to handwritten pages",
    outline:
      "Turns typed text into realistic handwritten notebook pages, with full Cyrillic support including the Mongolian letters Ө and Ү. Free, no ads, and no user data stored.",
    features: [
      "Several handwriting styles, mixed for a natural look",
      "Font size, line spacing and pen pressure",
      "Ink colour and lined, grid or plain paper",
      "Export as PNG images or one PDF",
    ],
    tech: ["Cyrillic", "MN / EN", "PDF export"],
    status: "Live",
    link: "https://hand-writing-pi.vercel.app",
    toolkit: { slug: "handwriting", category: "Tools" },
  },
  {
    id: "alarm-handbook",
    name: "Transmission Alarm Handbook",
    tagline: "Alarm reference for transmission engineers",
    outline:
      "A searchable, bilingual reference for common transmission alarms on Huawei and ZTE WDM/OTN, PTN and microwave equipment. Each alarm explains its meaning, likely causes, how to check, how to fix and how it clears — styled like a NOC alarm console.",
    features: ["Searchable alarm cards", "Root-cause vs. downstream alarms", "Cross-vendor alarm mapping", "Troubleshooting workflow"],
    tech: ["Huawei", "ZTE", "MN / EN", "Vercel"],
    status: "Live",
    link: "https://trx-alarm-handbook.vercel.app",
    toolkit: { slug: "alarm-handbook", category: "Tools" },
  },
  {
    id: "link-budget",
    name: "DWDM Link Budget Calculator",
    tagline: "Optical line planning tool",
    outline:
      "A visual calculator for a multi-span DWDM line with OADM and OLA sites. Enter span losses and wavelength counts to see amplifier gains, power levels and OSNR in both directions, with suggestions for weak points.",
    features: ["Line diagram", "Amplifier gain suggestions", "OSNR per direction", "Working & protection routes"],
    tech: ["HTML / JS", "Optical engineering"],
    status: "Internal tool",
    link: "",
  },
  {
    id: "osp",
    name: "OSP Field Map",
    tagline: "Outside-plant network map",
    outline:
      "A map application for outside-plant telecom infrastructure — fiber cables, conduits, poles, cabinets and splice enclosures — backed by a cloud database built to handle tens of thousands of assets.",
    features: ["Asset map", "KMZ data import", "Database-backed for large datasets"],
    tech: ["Supabase", "Vercel", "Maps"],
    status: "Internal tool",
    link: "",
  },
  {
    id: "svayam",
    name: "Svayam · Сваям",
    tagline: "Self-discovery tests for teens and students",
    outline:
      "A bilingual self-discovery website with 14 free tests on personality, skills, relationships and career interests. Questions come one per screen, results appear as colored bars and can be downloaded as a PDF report. Nothing is saved.",
    features: ["14 free tests", "Big Five personality", "One question per screen", "PDF results report"],
    tech: ["MN / EN", "PDF export", "Vercel"],
    status: "Live",
    link: "https://svayam-mn.vercel.app",
  },
  {
    id: "booknook",
    name: "BookNook · Номын тавиур",
    tagline: "Book rental service",
    outline:
      "A book rental website for Ulaanbaatar: browse the shelf, rent books by the week, and choose delivery or a pickup point. An admin page manages books, rentals and return dates.",
    features: ["Weekly book rental", "Delivery & pickup points", "Book suggestions", "Admin page"],
    tech: ["Supabase", "Vercel", "MN / EN"],
    status: "Live",
    link: "https://booknook-mn.vercel.app",
  },
  {
    id: "go-rules",
    name: "Go Rules in Mongolian",
    tagline: "Learn the game of Go",
    outline: "A Mongolian-language guide to the rules of Go (Weiqi / Igo / Baduk), written for beginners.",
    features: ["Step-by-step rules", "Beginner friendly", "Mongolian language"],
    tech: ["HTML / CSS", "Vercel"],
    status: "Live",
    link: "https://go-mn.vercel.app",
  },
  {
    id: "frostle",
    name: "Frostle",
    tagline: "Virtual pet game",
    outline:
      "A virtual pet game starring a snow leopard cub. Care has to be balanced — too much or too little lowers its mood — with daily and weekly mood reports.",
    features: ["Balance-based care", "Mood reports", "Game-over limits"],
    tech: ["HTML / JS", "Game"],
    status: "Coming soon",
    link: "",
  },
  {
    id: "amaraya",
    name: "Amaraya",
    tagline: "Travel planner for Mongolian travellers",
    outline:
      "A bilingual travel web app: describe a trip and get a free AI-drafted plan, or follow hand-verified city routes from Ulaanbaatar. Booking help, a trip-planner service and an eSIM shop are built in.",
    features: ["Free AI trip plans", "Verified city routes", "Booking & planner service", "eSIM shop"],
    tech: ["Claude API", "Google Maps", "MN / EN", "Vercel"],
    status: "In development",
    link: "",
    hidden: true, // commercial — show after launch by deleting this line
  },
  {
    id: "one-product",
    name: "One-Product Shop",
    tagline: "One product, every 24 hours",
    outline: "An online shop that sells a single product at a time, replaced with a new one every 24 hours.",
    features: ["Single daily product", "24-hour countdown"],
    tech: ["Web shop"],
    status: "In development",
    link: "",
    hidden: true, // commercial — show after launch by deleting this line
  },
];

/* ── Knowledge sharing (tutorials) ─────────────────────────── */

export type Lesson = {
  id: string;
  title: string;
  series: string; // e.g. "Transmission Pro" or "Transmission 101"
  level: "Beginner" | "Pro";
  topic: string; // e.g. "OTN", "DWDM", "PTN", "Microwave"
  language: string; // e.g. "English", "Mongolian"
  duration: string; // e.g. "2:26"
  summary: string;
  covers: string[];
  video: string; // file in /public/videos, or a full YouTube/Facebook URL
  poster?: string; // preview image shown before the video plays
  slides?: string; // link to the slide deck
  slideCount?: number;
};

export const lessons: Lesson[] = [
  {
    id: "otn-hierarchy",
    title: "OTN hierarchy and mapping",
    series: "Transmission Pro",
    level: "Pro",
    topic: "OTN",
    language: "English",
    duration: "2:26",
    summary:
      "How every client service rides a wavelength: the OTN layers and frame, ODU0 to ODU4 to ODUCn, tributary slots, mapping and multiplexing — with a worked example — plus overhead, alarms and troubleshooting. Based on ITU-T G.709.",
    covers: [
      "Why OTN, its layers and the frame",
      "Rates and tributary slots",
      "Mapping and multiplexing, with a worked example",
      "Beyond 100G: ODUCn, OTUCn and FlexO",
      "Overhead, alarms, troubleshooting and planning",
      "Cheat sheet",
    ],
    video: "/videos/otn-hierarchy-pro-en.mp4",
    poster: "/videos/otn-hierarchy-pro-en.jpg",
    slides: "https://claude.ai/artifact/KcabxACoisNEsRwgfiR1Bb",
    slideCount: 18,
  },
];

// Topics in preparation — shown as "Coming soon". Delete a line when its lesson is published.
export const upcomingLessons = [
  "Protection: OLP, ODUk SNCP and ASON/WSON",
  "Microwave XPIC and adaptive modulation",
  "PTN tunnel and pseudowire troubleshooting",
];

/* ── Certifications, education & languages ────────────────── */

export type Credential = {
  name: string;
  issuer: string;
  year: string;
};

export const credentials: { group: string; icon: "award" | "education" | "languages" | "training" | "events"; items: Credential[] }[] = [
  {
    group: "Certifications",
    icon: "award",
    items: [
      { name: "Huawei Certified ICT Professional (HCIP)", issuer: "Huawei", year: "[Year]" },
      { name: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", year: "[Year]" },
    ],
  },
  {
    group: "Education",
    icon: "education",
    items: [
      { name: "Master of Engineering, Telecommunications", issuer: "MUST", year: "2004 – 2005" },
      { name: "Bachelor of Engineering, Telecommunications", issuer: "MUST", year: "2000 – 2004" },
    ],
  },
  {
    group: "Languages",
    icon: "languages",
    items: [
      { name: "Mongolian", issuer: "Native", year: "" },
      { name: "English", issuer: "Intermediate", year: "" },
      { name: "Russian", issuer: "Beginner", year: "" },
    ],
  },
  {
    group: "Technical training",
    icon: "training",
    items: [{ name: "[Vendor training course]", issuer: "[Huawei / ZTE]", year: "[Year]" }],
  },
  {
    group: "Workshops & conferences",
    icon: "events",
    items: [{ name: "[Workshop or conference]", issuer: "[Organizer]", year: "[Year]" }],
  },
];

/* ── Navigation ────────────────────────────────────────────── */

export const nav: { id: string; label: string; href?: string }[] = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Toolkit", href: "/toolkit/" },
  { id: "contact", label: "Contact" },
];

export const yearsOfExperience = () => new Date().getFullYear() - site.careerStart;
