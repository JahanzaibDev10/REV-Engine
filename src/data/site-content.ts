/** Editable site-wide content sourced from revengine-iq.com */

export const SITE = {
  name: "RevEngine-IQ",
  tagline: "Driving Revenue Intelligence",
  url: "https://revengine-iq.com/",
  phone: "1-(919) 723-4591",
  phoneRaw: "+19197234591",
  whatsapp: "1-(919) 723-4591",
  email: "kristie.morgan07@gmail.com",
  address: "Lillington, NC 27546, USA",
  hours: "Mon–Fri · 9:00am – 5:00pm ET",
  linkedinCompany: "https://www.linkedin.com/company/rev-engine-iq/",
  linkedinFounder: "https://www.linkedin.com/in/kristie-morgan/?skipRedirect=true",
  featuredArticle:
    "https://businessnoww.com/building-predictable-revenue-through-trust-and-leadership-in-conversation-with-kristie-morgan-founder-ceo-of-revengine-iq/",
} as const;

export const HOME_HERO = {
  eyebrow: "Welcome to RevEngine-IQ",
  badge: "Where demand meets opportunity",
  heading: "Intelligent Outreach. Real Revenue Generated Results.",
  description:
    "We help B2B companies book sales meetings with qualified decision-makers — from Managers and Directors to VPs and C-Suite — without hiring or guessing.",
  primaryCta: { label: "Book Your Growth Discovery Call", href: "/contact" },
  secondaryCta: { label: "Explore Our Solutions", href: "/solutions" },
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
  "B2B Lead Generation",
  "Qualified Appointment Setting",
  "Multi-Channel Outreach",
  "ICP + Persona Development",
  "Messaging Strategy",
  "Pipeline Acceleration",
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
      "Today, RevEngine-IQ represents the evolved, intelligent, revenue-driven version of that legacy — built for scale, precision, and modern growth.",
    ],
  },
  whyTitle: "The IQ behind Revenue",
  whyIntro:
    "Every conversation is intentional. Every meeting is revenue-aligned. We connect you with the right decision-makers and build pipeline that qualifies.",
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
      "A comprehensive revenue engine — strategy, outreach, qualification, and booked meetings that qualify.",
    steps: ["Identify", "Engage", "Book", "Close"],
  },
  appointmentSetting: {
    title: "Strategic B2B Appointment Setting",
    description:
      "We book qualified sales meetings for B2B companies — premium B2B lead generation and appointment setting with smart, specific targeted outreach that fills your pipeline. Engineered for modern revenue teams.",
  },
} as const;

export const FOUNDER = {
  name: "Kristie Morgan",
  title: "Founder & CEO",
  eyebrow: "Meet the founder",
  heading: "Founder-led oversight on every engagement.",
  bio: [
    "Kristie Morgan founded RevEngine-IQ to bring boutique, senior-led revenue expertise to B2B companies that outgrew their old sales motion.",
    "She personally leads every engagement — from strategy to execution — combining decades of sales leadership with modern revenue intelligence.",
    "Featured in Business Now Publication, Kristie is recognized for building predictable revenue through trust, leadership, and intentional outreach.",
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
      role: "Lead Generation & Appointment Setting",
      bio: "Execute multi-channel outreach, qualification, and meeting generation for B2B clients.",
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
    "We specialize in Cybersecurity, FinTech, EdTech, Healthcare, SaaS, and Professional Services — connecting you with qualified decision-makers at every level.",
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
  heading: "Better yet — book your Discovery Call.",
  description:
    "We love our customers, so feel free to call during normal business hours. Share a few details and Kristie will personally follow up within one business day.",
  cta: "Schedule a Discovery Call",
} as const;
