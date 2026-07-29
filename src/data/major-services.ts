/** Major service offerings with packages/tiers for dedicated service pages. */

export type ServicePackage = {
  name: string;
  summary: string;
  includes: string[];
  bestFor: string;
  featured?: boolean;
};

export type MajorService = {
  slug: string;
  href: string;
  shortLabel: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  focuses: string[];
  outcomes: string[];
  packages: ServicePackage[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export const SERVICES_OVERVIEW = {
  eyebrow: "Services",
  heading: "Create, activate, accelerate, and execute revenue pipeline.",
  description:
    "RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution services that help organizations generate qualified opportunities, accelerate sales cycles, and drive predictable revenue growth.",
  primaryCta: { label: "Book an Assessment", href: "/#contact" },
  secondaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
} as const;

export const MAJOR_SERVICES: MajorService[] = [
  {
    slug: "pipeline-creation",
    href: "/services/pipeline-creation",
    shortLabel: "Pipeline Creation",
    title: "Pipeline Creation",
    eyebrow: "Net-new opportunities",
    summary:
      "Pipeline Creation is the development of new sales opportunities through proactive prospect identification and engagement.",
    description:
      "Pipeline Creation is the process of identifying, engaging, and generating net-new sales opportunities that do not currently exist in the client's pipeline. The purpose is to create new opportunities from untapped markets, accounts, and prospects.",
    focuses: [
      "Prospect list building",
      "Account research",
      "Cold calling",
      "Email outreach",
      "LinkedIn prospecting",
      "Lead generation",
      "First meetings booked",
    ],
    outcomes: [
      "A new opportunity enters the sales pipeline.",
      "New opportunities created from untapped markets, accounts, and prospects.",
    ],
    packages: [
      {
        name: "Prospect Research",
        summary: "Identify and prepare net-new accounts and prospects for outreach.",
        includes: ["Prospect list building", "Account research"],
        bestFor: "Teams that need a qualified target list before outreach begins",
      },
      {
        name: "Multi-Channel Prospecting",
        summary:
          "Proactive prospect identification and engagement across outbound channels.",
        includes: [
          "Prospect list building",
          "Account research",
          "Cold calling",
          "Email outreach",
          "LinkedIn prospecting",
          "Lead generation",
        ],
        bestFor: "Organizations ready to generate net-new pipeline activity",
        featured: true,
      },
      {
        name: "Full Pipeline Creation",
        summary:
          "End-to-end Pipeline Creation that develops new sales opportunities through proactive engagement.",
        includes: [
          "Prospect list building",
          "Account research",
          "Cold calling",
          "Email outreach",
          "LinkedIn prospecting",
          "Lead generation",
          "First meetings booked",
        ],
        bestFor: "Companies that need net-new opportunities entering the sales pipeline",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
  {
    slug: "pipeline-activation",
    href: "/services/pipeline-activation",
    shortLabel: "Pipeline Activation",
    title: "Pipeline Activation",
    eyebrow: "Qualified conversations",
    summary:
      "Pipeline Activation transforms potential buyers into qualified sales opportunities through engagement, qualification, and meaningful sales conversations.",
    description:
      "Pipeline Activation is the process of converting targeted prospects into active sales conversations that meet qualification standards and warrant engagement by the sales team. The purpose is to activate buying interest and turn prospects into qualified opportunities.",
    focuses: [
      "Prospect engagement",
      "Qualification calls",
      "Discovery conversations",
      "Needs identification",
      "Interest validation",
      "Meeting scheduling",
    ],
    outcomes: [
      "A prospect becomes an active sales opportunity.",
      "Buying interest activated into qualified opportunities for the sales team.",
    ],
    packages: [
      {
        name: "Engagement Sprint",
        summary: "Focused prospect engagement and interest validation.",
        includes: ["Prospect engagement", "Interest validation", "Meeting scheduling"],
        bestFor: "Teams with targeted prospects ready for outreach",
      },
      {
        name: "Qualification Program",
        summary:
          "Convert targeted prospects into active sales conversations that meet qualification standards.",
        includes: [
          "Prospect engagement",
          "Qualification calls",
          "Discovery conversations",
          "Needs identification",
          "Interest validation",
          "Meeting scheduling",
        ],
        bestFor: "Organizations that need qualified opportunities for sales engagement",
        featured: true,
      },
      {
        name: "Activation + Handoff",
        summary:
          "Full Pipeline Activation that turns prospects into active sales opportunities.",
        includes: [
          "Prospect engagement",
          "Qualification calls",
          "Discovery conversations",
          "Needs identification",
          "Interest validation",
          "Meeting scheduling",
        ],
        bestFor: "Companies ready to hand qualified conversations to the sales team",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
  {
    slug: "pipeline-acceleration",
    href: "/services/pipeline-acceleration",
    shortLabel: "Pipeline Acceleration",
    title: "Pipeline Acceleration",
    eyebrow: "Increase pipeline velocity",
    summary:
      "Pipeline Acceleration helps qualified opportunities advance through the sales process more efficiently, increasing pipeline velocity and revenue potential.",
    description:
      "Pipeline Acceleration is the process of increasing the speed, quality, and volume of qualified opportunities progressing through the sales cycle. The purpose is to move opportunities toward revenue faster.",
    focuses: [
      "Appointment setting",
      "Follow-up campaigns",
      "Opportunity nurturing",
      "Stakeholder engagement",
      "Meeting coordination",
      "Re-engagement campaigns",
    ],
    outcomes: [
      "Shorter sales cycles and increased opportunity progression.",
      "Qualified opportunities move toward revenue faster.",
    ],
    packages: [
      {
        name: "Follow-Up Acceleration",
        summary: "Tighten follow-up and meeting coordination to keep opportunities moving.",
        includes: ["Appointment setting", "Follow-up campaigns", "Meeting coordination"],
        bestFor: "Teams with qualified opportunities slowing in the cycle",
      },
      {
        name: "Velocity Campaign",
        summary:
          "Increase the speed, quality, and volume of qualified opportunities progressing through the sales cycle.",
        includes: [
          "Appointment setting",
          "Follow-up campaigns",
          "Opportunity nurturing",
          "Stakeholder engagement",
          "Meeting coordination",
          "Re-engagement campaigns",
        ],
        bestFor: "Organizations focused on shorter sales cycles this quarter",
        featured: true,
      },
      {
        name: "Full Pipeline Acceleration",
        summary:
          "Comprehensive acceleration support that advances qualified opportunities more efficiently.",
        includes: [
          "Appointment setting",
          "Follow-up campaigns",
          "Opportunity nurturing",
          "Stakeholder engagement",
          "Meeting coordination",
          "Re-engagement campaigns",
        ],
        bestFor: "Companies that need higher pipeline velocity and revenue potential",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
  },
  {
    slug: "pipeline-execution",
    href: "/services/pipeline-execution",
    shortLabel: "Pipeline Execution",
    title: "Pipeline Execution",
    eyebrow: "Strategy into revenue",
    summary:
      "Pipeline Execution is the disciplined delivery of sales and prospecting activities that transform pipeline strategy into measurable revenue results.",
    description:
      "Pipeline Execution is the coordinated implementation of the people, processes, technology, and activities necessary to consistently generate, activate, accelerate, and convert pipeline into revenue. The purpose is to ensure pipeline strategy produces measurable business outcomes.",
    focuses: [
      "SDR execution",
      "Prospecting campaigns",
      "Qualification workflows",
      "Appointment delivery",
      "CRM management",
      "Sales process adherence",
      "Revenue operations alignment",
      "Performance reporting",
    ],
    outcomes: [
      "Predictable pipeline generation and revenue growth.",
      "Pipeline strategy produces measurable business outcomes.",
    ],
    packages: [
      {
        name: "Execution Essentials",
        summary: "Core prospecting, qualification, and appointment delivery support.",
        includes: [
          "SDR execution",
          "Prospecting campaigns",
          "Qualification workflows",
          "Appointment delivery",
        ],
        bestFor: "Teams that need disciplined outbound and qualification delivery",
      },
      {
        name: "Managed Pipeline Execution",
        summary:
          "Coordinated people, process, and activity delivery that converts pipeline strategy into revenue.",
        includes: [
          "SDR execution",
          "Prospecting campaigns",
          "Qualification workflows",
          "Appointment delivery",
          "CRM management",
          "Sales process adherence",
          "Performance reporting",
        ],
        bestFor: "Organizations that want consistent pipeline generation with clear reporting",
        featured: true,
      },
      {
        name: "Full Revenue Execution",
        summary:
          "End-to-end Pipeline Execution aligned to revenue operations and measurable growth.",
        includes: [
          "SDR execution",
          "Prospecting campaigns",
          "Qualification workflows",
          "Appointment delivery",
          "CRM management",
          "Sales process adherence",
          "Revenue operations alignment",
          "Performance reporting",
        ],
        bestFor: "Companies that need predictable pipeline generation and revenue growth",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
];

export function getMajorService(slug: string) {
  return MAJOR_SERVICES.find((service) => service.slug === slug);
}

export const MAJOR_SERVICE_NAV = MAJOR_SERVICES.map((service) => ({
  label: service.shortLabel,
  href: service.href,
}));
