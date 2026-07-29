/** Editable site-wide content sourced from revengine-iq.com */

export const SITE = {
  name: "RevEngine-IQ",
  tagline: "We Build the Road. We Drive the Success.",
  url: "https://revengine-iq.com/",
  phone: "1-(919) 723-4591",
  phoneRaw: "+19197234591",
  whatsapp: "1-(919) 723-4591",
  email: "kristie.morgan07@gmail.com",
  address: "Lillington, NC 27546, USA",
  hours: "Mon-Fri · 9:00am - 5:00pm ET",
  linkedinCompany: "https://www.linkedin.com/company/rev-engine-iq/",
  linkedinFounder: "https://www.linkedin.com/in/kristie-morgan/?skipRedirect=true",
  /** Verified Business Now founder feature URL (existing project link). */
  featuredArticle:
    "https://businessnoww.com/building-predictable-revenue-through-trust-and-leadership-in-conversation-with-kristie-morgan-founder-ceo-of-revengine-iq/",
  /**
   * REQUIRED - Influential Women article URL.
   * Not found in existing project files. Replace this empty string with the final
   * published article URL before go-live. Do not invent or guess a URL.
   */
  influentialWomenArticleUrl: "",
} as const;

/** Third-party founder recognition / credibility features. */
export const FOUNDER_RECOGNITION = {
  eyebrow: "Founder recognition",
  heading: "Third-party features recognizing Kristie Morgan.",
  description:
    "Independent publications have featured Kristie Morgan, Founder & CEO of RevEngine-IQ, for leadership, resilience, and revenue expertise.",
  founder: {
    name: "Kristie Morgan",
    title: "Founder & CEO",
    company: "RevEngine-IQ",
  },
  influentialWomen: {
    publication: "Influential Women",
    badgeAlt:
      "Influential Women Verified badge - official circular IW recognition seal",
    articleImageAlt:
      "Featured Influential Women article visual for Kristie Morgan, Founder and CEO of RevEngine-IQ - The Leadership You Earn Through Adversity",
    articleTitle:
      "The Leadership You Earn Through Adversity: How I Rebuilt My Life, My Career, and My Purpose",
    summary:
      "An Influential Women feature on Kristie Morgan's leadership journey - rebuilding life, career, and purpose through adversity.",
    ctaLabel: "Read the Influential Women article",
  },
  businessNow: {
    publication: "Business Now",
    articleTitle: "Building Predictable Revenue Through Trust and Leadership",
    summary:
      "A Business Now conversation with Kristie Morgan on trust-led leadership and building predictable revenue with RevEngine-IQ.",
    ctaLabel: "Read the Business Now feature",
  },
} as const;

export const HOME_HERO = {
  eyebrow: "Welcome to RevEngine-IQ",
  badge: "Revenue intelligence & execution",
  heading: "We Build the Road. We Drive the Success.",
  description:
    "RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution services that help organizations generate qualified opportunities, accelerate sales cycles, and drive predictable revenue growth.",
  supportLine:
    "We don't just book appointments. We create, activate, accelerate, and execute revenue pipeline.",
  primaryCta: { label: "Book an Assessment", href: "#contact" },
  secondaryCta: { label: "Explore Our Services", href: "/services" },
  stats: [
    { k: "Lillington, NC", v: "Serving nationwide" },
    { k: "35+ years", v: "Human-driven conversations" },
    { k: "B2B focused", v: "Cyber · Fin · Health · SaaS" },
  ],
} as const;

export const SPECIALIZATIONS = [
  "Cybersecurity",
  "FinTech",
  "EdTech",
  "Healthcare",
  "SaaS",
  "Professional Services",
] as const;

export const CORE_SERVICES = [
  "Pipeline Creation",
  "Pipeline Activation",
  "Pipeline Acceleration",
  "Pipeline Execution",
] as const;

export const ABOUT_CONTENT = {
  eyebrow: "About RevEngine-IQ",
  heading: "Developing intelligent opportunities that drive revenue.",
  intro:
    "RevEngine-IQ combines strategy, data, and over 35 years of human-driven conversations that create opportunities that convert.",
  evolution: {
    title: "Our Evolution From VES to RevEngine-IQ",
    paragraphs: [
      "RevEngine-IQ was built on the proven foundation of VES, delivering high-quality B2B lead generation and appointment setting for years.",
      "Today, RevEngine-IQ represents the evolved, intelligent, revenue-driven version of that legacy - built for scale, precision, and modern growth.",
    ],
  },
  whyTitle: "The IQ behind Revenue",
  whyIntro:
    "We combine strategy, data, and hands-on execution to create, activate, accelerate, and execute revenue pipeline with intentional conversations.",
  differentiators: [
    "Precision targeting",
    "Strategic qualification",
    "Performance-driven models",
    "Transparent communication",
    "Enterprise-level standards",
    "Founder-led oversight",
  ],
  partnership: {
    title: "Full Pipeline Partnership",
    description:
      "We don't just book appointments. We create, activate, accelerate, and execute revenue pipeline.",
    steps: ["Create", "Activate", "Accelerate", "Execute"],
  },
  appointmentSetting: {
    title: "Strategic Pipeline Activation",
    description:
      "Pipeline Activation transforms potential buyers into qualified sales opportunities through engagement, qualification, and meaningful sales conversations.",
  },
} as const;

export const FOUNDER = {
  name: "Kristie Morgan",
  title: "Founder & CEO",
  eyebrow: "Meet the founder",
  heading: "Founder-led oversight on every engagement.",
  bio: [
    "Kristie Morgan founded RevEngine-IQ to bring boutique, senior-led revenue expertise to B2B companies that outgrew their old sales motion.",
    "She personally leads every engagement - from strategy to execution - combining decades of sales leadership with modern revenue intelligence.",
    "Featured by Influential Women and Business Now Publication, Kristie is recognized for leadership forged through adversity and for building predictable revenue through trust, leadership, and intentional outreach.",
  ],
  stats: [
    { k: "35+ yrs", l: "Sales leadership" },
    { k: "B2B focus", l: "Complex cycles" },
    { k: "Nationwide", l: "US coverage" },
  ],
} as const;

export const TEAM = {
  eyebrow: "Meet Our Team of Experts",
  heading: "Senior-led revenue expertise.",
  description:
    "RevEngine-IQ is built on founder-led oversight and a team of experienced B2B revenue professionals who understand complex sales cycles.",
  members: [
    {
      name: "Kristie Morgan",
      role: "Founder & CEO",
      bio: "Leads strategy, client engagement, and revenue execution across all RevEngine-IQ programmes.",
      featured: true as const,
    },
    {
      name: "Revenue Operations",
      role: "Pipeline & CRM Intelligence",
      bio: "Supports CRM analysis, pipeline diagnostics, and revenue recovery planning.",
    },
    {
      name: "Outbound Specialists",
      role: "Pipeline Creation & Activation",
      bio: "Execute multi-channel outreach, qualification, and opportunity generation for B2B clients.",
    },
    {
      name: "Strategic Advisors",
      role: "Sales Process & Forecasting",
      bio: "Guide sales process audits, forecast accuracy reviews, and account expansion strategies.",
    },
  ],
} as const;

export const INDUSTRIES_CONTENT = {
  eyebrow: "Our Industries & Clients",
  heading: "Purpose-built for complex B2B categories.",
  description:
    "We specialize in Cybersecurity, FinTech, EdTech, Healthcare, SaaS, and Professional Services - connecting you with qualified decision-makers at every level.",
  items: [
    {
      title: "Cybersecurity",
      desc: "Technical buyers, long cycles, and competitive markets requiring precise targeting.",
    },
    {
      title: "FinTech",
      desc: "Regulated environments, senior stakeholders, and revenue-aligned conversations.",
    },
    {
      title: "EdTech",
      desc: "Institutional buyers, procurement cycles, and consultative selling motions.",
    },
    {
      title: "Healthcare",
      desc: "Compliance-aware outreach, long procurement, and senior decision-makers.",
    },
    {
      title: "SaaS",
      desc: "Complex sales cycles, technical buyers, and scalable outbound playbooks.",
    },
    {
      title: "Professional Services",
      desc: "Consultative selling, referral engines, and high-trust positioning.",
    },
  ],
} as const;

export const CONTACT_CONTENT = {
  eyebrow: "Contact us",
  heading: "Book an Assessment or Request a Revenue Audit.",
  description:
    "Share a few details about your CRM, pipeline, or recovery goals. Kristie will personally follow up within one business day - call during normal business hours if you prefer.",
  cta: "Book an Assessment",
} as const;
