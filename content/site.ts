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
  name: "T Jasen",
  initials: "TJ",
  title: "Senior IP & Networking Engineer",
  industry: "Telecommunications / ICT",
  careerStart: 2005,
  location: "Ulaanbaatar, Mongolia",
  employer: "Mobicom Corporation LLC",
  employerSince: 2013,

  // Used for SEO, Open Graph and the sitemap. Change after deploying.
  url: "https://your-domain.vercel.app",

  tagline: "Engineering the networks a country runs on.",
  intro:
    "I design, build and keep nationwide carrier networks running — from the optical layer up through IP/MPLS services. Since 2005 I have worked across transmission and IP, and since 2013 I have been an IP & Networking Engineer at Mobicom, Mongolia.",

  email: "[your.email@example.com]",
  linkedin: "https://www.linkedin.com/in/[your-profile]",
  phone: "", // optional, e.g. "+976 ..." — leave empty to hide
  cvFile: "/cv.pdf", // replace public/cv.pdf with your real CV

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
  "IP/MPLS core & backbone",
  "MPLS-TP → IP/MPLS migration",
  "OTN / WDM optical transport",
  "Huawei · ZTE multi-vendor",
];

export const about = {
  bio: [
    "My career began in 2005 in telecommunications transmission, and has grown into end-to-end responsibility for carrier IP and bearer networks: the infrastructure that every mobile, enterprise and internet service ultimately rides on.",
    "At Mobicom Corporation, Mongolia's first mobile operator, I work on the implementation and maintenance of the nationwide IP and bearer network — IP/MPLS engineering and optimization, the migration from MPLS-TP (PTN) to a pure IP/MPLS network, and integration of Huawei and ZTE platforms into one coherent architecture.",
    "Mongolia's distances make every design decision count: long-haul fiber, sparse sites, harsh winters. That shapes how I think about networks — protection first, then capacity, then everything else.",
  ],
  philosophy: [
    {
      title: "Design for the failure",
      text: "Every link will be cut eventually. A network is only as good as its protection paths and how predictably it converges.",
    },
    {
      title: "Measure before changing",
      text: "Baselines, monitoring and clear rollback plans come before any migration window — not after.",
    },
    {
      title: "Vendor-neutral thinking",
      text: "Standards-based architecture lets Huawei and ZTE equipment work as one network rather than two islands.",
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
    period: "2005",
    title: "Career start in telecommunications",
    org: "[Company name]",
    text: "[Your first role and what you worked on — e.g. transmission equipment installation and commissioning.]",
  },
  {
    period: "2005 – 2013",
    title: "[Role title]",
    org: "[Company name]",
    text: "[Key responsibilities and technologies in this period.]",
  },
  {
    period: "2013",
    title: "IP & Networking Engineer",
    org: "Mobicom Corporation LLC",
    text: "Joined the IP & networking engineering team, working on the nationwide IP and bearer network.",
  },
  {
    period: "[Year]",
    title: "Multi-vendor integration",
    org: "Mobicom Corporation LLC",
    text: "Integration of Huawei and ZTE transmission and IP platforms into a single operational network.",
  },
  {
    period: "[Year]",
    title: "MPLS-TP to IP/MPLS migration",
    org: "Mobicom Corporation LLC",
    text: "Evolution of the bearer network from MPLS-TP (PTN) to pure IP/MPLS.",
  },
  {
    period: "Today",
    title: "Senior IP & Networking Engineer",
    org: "Mobicom Corporation LLC",
    text: "IP/MPLS engineering and optimization, OTN/WDM transport, network resilience and service protection.",
    current: true,
  },
];

export const careerHighlights = [
  "Nationwide IP and bearer network implementation and maintenance",
  "IP/MPLS network engineering and optimization",
  "Migration from MPLS-TP (PTN) to pure IP/MPLS",
  "Multi-vendor integration across Huawei and ZTE",
  "OTN/WDM optical transport networks",
  "Network architecture, resilience and service protection",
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
    id: "ip",
    name: "IP Networking",
    layer: "L3 · Services & routing",
    summary: "Carrier routing, MPLS and VPN services across the national backbone.",
    skills: ["TCP/IP", "BGP", "OSPF", "MPLS", "IP QoS", "EVPN", "L3VPN", "SRv6"],
  },
  {
    id: "optical",
    name: "Optical Transport",
    layer: "L0–L1 · Photonic & OTN",
    summary: "The physical layer underneath: wavelengths, OTN switching and optical budgets.",
    skills: ["OTN", "WDM / DWDM", "ROADM", "ODUk protection", "Optical power engineering"],
  },
  {
    id: "vendors",
    name: "Network Vendors",
    layer: "Platforms",
    summary: "Hands-on with the two major vendor ecosystems in the network.",
    skills: ["Huawei", "ZTE"],
  },
  {
    id: "ops",
    name: "Network Management",
    layer: "Operations",
    summary: "Keeping a live network healthy, and changing it without breaking it.",
    skills: ["Network monitoring", "Troubleshooting", "Performance optimization", "Network migration"],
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
    id: "ipmpls-evolution",
    title: "Nationwide IP/MPLS network evolution",
    summary:
      "Evolution of the national IP and bearer network to carry mobile backhaul, enterprise and internet services on a unified IP/MPLS architecture.",
    scope: [
      "IGP design and optimization (OSPF) across core and aggregation",
      "BGP and MPLS L3VPN service design",
      "QoS policy for mixed mobile and enterprise traffic",
    ],
    tags: ["IP/MPLS", "BGP", "OSPF", "L3VPN", "QoS"],
    role: "[Your role — e.g. design and implementation engineer]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
  {
    id: "mplstp-migration",
    title: "MPLS-TP (PTN) to IP/MPLS migration",
    summary:
      "Migration of the bearer network from MPLS-TP (PTN) to a pure IP/MPLS network, moving live services with minimal disruption.",
    scope: [
      "Service mapping from MPLS-TP tunnels and pseudowires to IP/MPLS equivalents",
      "Phased cut-over planning with rollback procedures",
      "Pre- and post-migration verification and monitoring",
    ],
    tags: ["MPLS-TP", "IP/MPLS", "EVPN", "Migration"],
    role: "[Your role]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
  {
    id: "multivendor",
    title: "Multi-vendor network integration",
    summary:
      "Integration of Huawei and ZTE platforms so that IP and transport services interoperate end to end across vendor boundaries.",
    scope: [
      "Interoperability of routing and MPLS signalling between vendors",
      "Consistent configuration standards and service templates",
      "Joint troubleshooting with vendor engineering teams",
    ],
    tags: ["Huawei", "ZTE", "IP/MPLS", "Interop"],
    role: "[Your role]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
  {
    id: "otn-wdm",
    title: "OTN/WDM transmission infrastructure",
    summary:
      "Implementation and maintenance of the optical transport layer carrying high-capacity traffic between regions.",
    scope: [
      "DWDM line design, amplifier placement and optical power budgets",
      "OTN switching and ODUk service provisioning",
      "ROADM-based wavelength routing",
    ],
    tags: ["OTN", "DWDM", "ROADM", "Optical"],
    role: "[Your role]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
  {
    id: "cross-border",
    title: "Cross-border telecommunications interconnection",
    summary:
      "International optical interconnection with neighbouring carriers, linking the national network to regional and global capacity.",
    scope: [
      "Border-site optical transport deployment and commissioning",
      "Coordination with the partner carrier on interfaces and acceptance testing",
      "[Add details you are permitted to share — sites, partner, technology]",
    ],
    tags: ["OTN", "DWDM", "Interconnect", "Huawei"],
    role: "[Your role]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
  {
    id: "resilience",
    title: "Network resilience & protection architecture",
    summary:
      "Protection design across optical and IP layers so that a fiber cut or node failure does not become a service outage.",
    scope: [
      "ODUk / optical-layer protection schemes",
      "IP/MPLS fast reroute and redundant path design",
      "Ring and mesh topology planning for diverse routing",
    ],
    tags: ["ODUk protection", "IP/MPLS", "Resilience", "OTN"],
    role: "[Your role]",
    period: "[Years]",
    outcome: "[Add a verified outcome you are allowed to share]",
  },
];

// Technologies offered as filter buttons above the project cards.
export const projectFilters = ["IP/MPLS", "OTN", "DWDM", "Migration", "Resilience", "Huawei", "ZTE", "EVPN", "BGP"];

/* ── Certifications & training ─────────────────────────────── */

export type Credential = {
  name: string;
  issuer: string;
  year: string;
};

export const credentials: { group: string; items: Credential[] }[] = [
  {
    group: "Professional certifications",
    items: [
      { name: "[Certification name — e.g. HCIP / HCIE Datacom]", issuer: "[Issuer]", year: "[Year]" },
      { name: "[Certification name]", issuer: "[Issuer]", year: "[Year]" },
    ],
  },
  {
    group: "Technical training",
    items: [
      { name: "[Huawei transmission training — course title]", issuer: "Huawei", year: "[Year]" },
      { name: "[ZTE training — course title]", issuer: "ZTE", year: "[Year]" },
    ],
  },
  {
    group: "Workshops",
    items: [{ name: "[Workshop title]", issuer: "[Organizer]", year: "[Year]" }],
  },
  {
    group: "Industry conferences",
    items: [{ name: "[Conference name]", issuer: "[City]", year: "[Year]" }],
  },
  {
    group: "Continuous development",
    items: [{ name: "[Self-study, standards work or courses you follow]", issuer: "[Source]", year: "Ongoing" }],
  },
];

/* ── Navigation ────────────────────────────────────────────── */

export const nav = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "topology", label: "Topology" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export const yearsOfExperience = () => new Date().getFullYear() - site.careerStart;
