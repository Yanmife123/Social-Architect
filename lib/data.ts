export const heroStats = [
  { value: "4", suffix: "+", label: "Years Track Record" },
  { value: "6", suffix: "x", label: "Industry Sectors" },
  { value: "100", suffix: "%", label: "Measurable ROI Focus" },
];

export const pillars = [
  {
    icon: "psychology",
    title: "1. Strategic Clarity",
    description:
      "Deep audience insights, persona architecture & authentic voice alignment.",
  },
  {
    icon: "auto_stories",
    title: "2. Compelling Stories",
    description:
      "Elevated graphics, retention carousels & high-conversion copy.",
  },
  {
    icon: "all_inclusive",
    title: "3. Sustainable Systems",
    description:
      "Repeatable calendar cadence, automation & pipeline conversion workflows.",
  },
];

type CaseStudy = {
  label: string;
  title: string;
  subtitle?: string;
  tags: string[];
  highlight?: string;
  items?: {
    image: string;
    title: string;
    note: string;
    badge: string;
    description: string;
  }[];
  slides?: {
    image: string;
    eyebrow: string;
    title: string;
    description: string;
  }[];
  brands?: {
    image: string;
    bg: string;
    eyebrow: string;
    title: string;
    description: string;
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    label: "Case Study 01",
    title: "Instagram Page Revamps & Visual Overhauls",
    subtitle: "Client Platforms: Redone Studios & Official Engiee",
    tags: ["Profile Architecture", "Bio Optimization", "Story Highlights"],
    highlight: "+140% Profile Visits",
    items: [
      {
        image: "/case-studies/engiee-revamp.jpg",
        title: "Official Engiee Revamp",
        note: "Custom highlighted icons, bio CTA restructure & pinned showcases",
        badge: "Revamp Verified",
        description:
          "Refined the artist/creator profile by introducing consistent typography, branded highlight covers (Bookings, Flyers, Studio Session), and pinned priority conversion reels.",
      },
      {
        image: "/case-studies/redone-studios-revamp.jpg",
        title: "Redone Studios Revamp",
        note: "Production studio profile redesign, link-in-bio & grid visual rhythm",
        badge: "Revamp Verified",
        description:
          "Transformed an unstructured timeline into a sleek production portfolio with standardized story icons (About Us, Contact, CEO, Podcasts) and cinematic grid banners.",
      },
    ],
  },
  {
    label: "Case Study 02",
    title: "'The Social Architect' Thought Leadership & Carousel Engine",
    subtitle:
      "High-Retention Viral Formats, Myth-Busting Carousels & Funnel Systems",
    tags: ["Carousel Framework", "Educational Hooks"],
    highlight: "High Saves & Shares",
    slides: [
      {
        image: "/case-studies/carousel-contents-conversions.jpg",
        eyebrow: "Service Anchor",
        title: "From Contents to Conversions",
        description:
          "Signature positioning asset outlining full-suite management offerings.",
      },
      {
        image: "/case-studies/carousel-face.jpg",
        eyebrow: "Myth vs Fact #01",
        title: "Showing Your Face Online",
        description:
          "Debunking faceless brand fallacies to double personal brand trust.",
      },
      {
        image: "/case-studies/carousel-virality.jpg",
        eyebrow: "Myth vs Fact #02",
        title: "Virality vs Value-Driven",
        description:
          "Explaining algorithmic reach and hashtag realities to founders.",
      },
      {
        image: "/case-studies/carousel-followers.jpg",
        eyebrow: "Myth vs Fact #03",
        title: "Followers vs Engagement",
        description:
          "Shifting client attention from vanity metrics to active community dialogue.",
      },
    ],
  },
  {
    label: "Case Study 03",
    title: "Brand Identity Systems, Launches & Client Collateral",
    subtitle:
      "Identity marks, editorial direction, podcast branding, and product rollouts",
    tags: ["Creative Direction", "Brand Positioning", "Cosmetics, Agency, Media"],
    brands: [
      {
        image: "/case-studies/iremis-cosmetics.jpg",
        bg: "#000000",
        eyebrow: "Beauty & Retail",
        title: "Iremi's Cosmetics",
        description:
          "Social media management, pure skincare messaging, customer care & reels.",
      },
      {
        image: "/case-studies/perfectionbiz.jpg",
        bg: "#0B2559",
        eyebrow: "Digital Agency",
        title: "PerfectionBiz Agency",
        description:
          "Multi-client campaign scaling, ad design, and content editorial systems.",
      },
      {
        image: "/case-studies/nccp-media.jpg",
        bg: "#1A1A1E",
        eyebrow: "Broadcast & Community",
        title: "NCCP Media Network",
        description:
          "Podcast audience building, episode promotions & community advocacy.",
      },
      {
        image: "/logo/social-architect.svg",
        bg: "#FFFFFF",
        eyebrow: "Master Brand",
        title: "The Social Architect",
        description:
          "Comprehensive strategic framework applied to cross-industry client accounts.",
      },
    ],
  },
];

export const capabilities = [
  {
    icon: "route",
    title: "Social Media Strategy & Planning",
    description:
      "Custom roadmaps, competitor analysis & audience persona mapping to guarantee every published asset serves direct business objectives.",
  },
  {
    icon: "calendar_today",
    title: "Content Planning & Calendars",
    description:
      "Systematic scheduling, core thematic pillars & workflow automation that eliminate ad-hoc stress and maintain strict posting consistency.",
  },
  {
    icon: "record_voice_over",
    title: "Brand Voice Development",
    description:
      "Cohesive tone-of-voice guidelines, editorial vocabulary matrices, and brand identity alignment across every customer touchpoint.",
  },
  {
    icon: "history_edu",
    title: "Content Writing & Storytelling",
    description:
      "High-converting captions, thought leadership articles, newsletter editions, and video scripts crafted with emotional resonance and clarity.",
  },
  {
    icon: "forum",
    title: "Community & Engagement",
    description:
      "Proactive community interaction, DM lead nurturing, sentiment handling, and transforming casual viewers into vocal brand evangelists.",
  },
  {
    icon: "ads_click",
    title: "Social Ads & Paid Campaigns",
    description:
      "Targeted Meta Ads management, budget efficiency, A/B creative testing, and full campaign launch support to accelerate paid acquisition.",
  },
  {
    icon: "query_stats",
    title: "Analytics & Optimization",
    description:
      "Bi-weekly dashboards, data-driven qualitative feedback, audience retention tracking, and iterative growth loops based on verified metrics.",
  },
  {
    icon: "devices",
    title: "Multi-Platform Ecosystems",
    description:
      "End-to-end execution natively adapted across Instagram, Facebook, TikTok, LinkedIn, and X without generic cross-posting degradation.",
  },
];

export const experience = [
  {
    date: "Nov 2024 – Present",
    current: true,
    company: "Redone Studios",
    role: "Social Media Manager",
    description:
      "Lead digital presence through content strategy, content planning, community management, campaign execution, performance analysis, and audience engagement, strengthening multi-platform visibility.",
    tags: ["Omnichannel Strategy", "Production Oversight", "Audience Architecture"],
  },
  {
    date: "Mar 2026 – Jul 2026",
    company: "Alluring Herbals",
    role: "Executive Assistant & Content Creator",
    description:
      "Executive and administrative support while overseeing brand content creation and digital communication. Planned content, managed calendars, coordinated daily operations, responded to enquiries, supported marketing campaigns, maintained brand consistency, and collaborated across teams.",
    tags: ["Beauty & Wellness", "Operations & Editorial", "Inquiry Pipeline"],
  },
  {
    date: "Jul 2025 – Dec 2025",
    company: "Abode Asset Limited",
    role: "Social Media Manager & Content Creator",
    description:
      "Managed social media platforms by developing content strategies, creating engaging content, planning campaigns, and supporting lead generation efforts.",
    tags: ["Real Estate Marketing", "High-Ticket Lead Generation", "Asset Video Showcases"],
  },
  {
    date: "Jan 2024 – Aug 2025",
    company: "NCCP",
    role: "Social Media Manager",
    description:
      "Developed and executed social media strategies, managed online communities, coordinated campaigns, created engaging content, monitored performance, and maintained communication that increased audience engagement.",
    tags: ["Community Building", "Public Communications", "Engagement Retention"],
  },
  {
    date: "May 2023 – Apr 2024",
    company: "Iremi's Cosmetics",
    role: "Social Media Manager",
    description:
      "Managed brand social platforms, planned and created engaging content, developed marketing campaigns, interacted with customers, and improved brand awareness.",
    tags: ["Cosmetics & Retail", "Customer Relations", "Viral Reel Formats"],
  },
  {
    date: "Feb 2021 – Dec 2023",
    company: "PerfectionBiz Digital Agency",
    role: "Social Media Manager",
    description:
      "Managed multiple client accounts across different industries, planned content calendars, managed online communities, monitored analytics, and supported paid ad campaigns.",
    tags: ["Agency Multi-Client Scaling", "Meta Ads Support", "Cross-Industry Campaigns"],
  },
];

type Metric = {
  icon: string;
  label: string;
  value: string;
  title: string;
  description: string;
  kind: "sparkline" | "ring" | "progress" | "text-pair" | "pulse";
  ringLabel?: string;
  progress?: number;
  left?: string;
  right?: string;
  pulseLabel?: string;
};

export const metrics: Metric[] = [
  {
    icon: "trending_up",
    label: "Audience Lift",
    value: "Increased",
    title: "Audience Engagement",
    description:
      "Across multiple client accounts through strategic content planning, humanized narratives, and audience-focused campaigns.",
    kind: "sparkline",
  },
  {
    icon: "visibility",
    label: "Market Recall",
    value: "Enhanced",
    title: "Brand Visibility",
    description:
      "Built consistent, memorable visual and written presence that established authority in beauty, real estate, and agency realms.",
    kind: "ring",
    ringLabel: "+85% Recall Index",
  },
  {
    icon: "savings",
    label: "Spend Efficiency",
    value: "Reduced 38%",
    title: "Advertising Waste",
    description:
      "Better audience segmentation, continuous creative variation testing, and budget reallocation toward verified winning ad sets.",
    kind: "progress",
    progress: 80,
  },
  {
    icon: "leaderboard",
    label: "Pipeline Value",
    value: "Scalable",
    title: "Lead Generation",
    description:
      "Directly supported client sales pipelines with targeted organic nurture funnels and precision paid acquisition campaigns.",
    kind: "text-pair",
    left: "High-Intent Leads",
    right: "Proven Inflow",
  },
  {
    icon: "groups",
    label: "Retention",
    value: "Active",
    title: "Online Communities",
    description:
      "Fostered real conversation, loyalty, repeat orders, and organic brand advocacy instead of dormant follower counts.",
    kind: "pulse",
    pulseLabel: "High Dialogue Velocity",
  },
  {
    icon: "sync_saved_locally",
    label: "Omnichannel",
    value: "5 Platforms",
    title: "Consistency Unified",
    description:
      "Coordinated brand perception across Instagram, TikTok, Meta platforms, and LinkedIn without fragmented messaging.",
    kind: "text-pair",
    left: "5 Ecosystems",
    right: "1 Unified Voice",
  },
];

export const coreDomains = [
  "Social Media Strategy",
  "Content Marketing",
  "Graphics & Video Creation",
  "Community Management",
  "Brand Positioning",
  "Paid Ads Management",
  "Analytics & Performance",
  "Audience Growth Architecture",
  "Campaign Management",
  "Influencer Marketing",
  "SEO & Hashtag Strategy",
];

export const stack = [
  { icon: "dashboard_customize", name: "Meta Suite", tag: "Advanced" },
  { icon: "campaign", name: "Ads Manager", tag: "Targeting" },
  { icon: "palette", name: "Canva", tag: "Design" },
  { icon: "movie_edit", name: "CapCut", tag: "Short-Form" },
  { icon: "cloud_done", name: "Google Suite", tag: "Docs/Sheets" },
  { icon: "table_chart", name: "Notion", tag: "Calendars" },
  { icon: "brush", name: "PixelLab", tag: "Typography" },
  { icon: "video_call", name: "Zoom", tag: "Briefings" },
];

export const education = {
  degree: {
    label: "Bachelor Degree",
    school: "Tai Solarin University of Education",
    detail: "Bachelor of Education (B.Ed.) in Sociological Studies",
    years: "2013 – 2018",
  },
  foundation: [
    { school: "Abibat Mogaji Senior", detail: "WASSCE (2009–2012)" },
    { school: "Iloro Junior Grammar", detail: "JSCE (2007–2009)" },
    { school: "St. Michael Ajibade", detail: "Primary (2003–2007)" },
  ],
};

export const contact = {
  email: "connect@simeonemmanuella.com",
  whatsapp: "+234 812 676 6155",
  whatsappHref: "https://wa.me/2348126766155",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Selected Work", href: "#featured-work", featured: true },
  { label: "Experience", href: "#experience" },
  { label: "Proof & ROI", href: "#proof" },
  { label: "Contact", href: "#contact" },
];

export const marqueeItems = [
  "Brand Narrative Architecture",
  "Multi-Platform Ecosystems",
  "Meta Ads & ROAS Precision",
  "Editorial Content Engines",
  "High-Retention Community Systems",
  "Measurable Funnel Conversions",
  "4+ Years Steering Growth",
];
