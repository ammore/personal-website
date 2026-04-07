export type Project = {
  slug: string;
  title: string;
  company?: string;
  type: "case-study" | "personal";
  tagline: string;
  tags: string[];
  timeline?: string;
  role?: string;
  summary: string;
  problem: string;
  approach: string;
  built: string[];
  outcome: string;
  url?: string;
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "user-model",
    title: "User Model",
    company: "OneSignal",
    type: "case-study",
    tagline: "End-to-end redesign of OneSignal's core data model from devices to users, enabling Custom Events, Event Streams, and enterprise deals the old architecture couldn't support.",
    tags: ["Data Infrastructure", "Developer Tools", "Alpha → GA"],
    timeline: "May 2022 – August 2023",
    role: "Product Manager",
    summary:
      "Led the end-to-end redesign of OneSignal's core data model from devices to users, coordinating across 6 product pods and shipping new APIs, SDKs, and UX across every platform. The new model directly enabled Custom Events, Event Streams, and new integrations, and opened the door to enterprise deals the old architecture couldn't support.",
    problem:
      "OneSignal's device-centric data model didn't reflect how modern apps think about users. A single person might have multiple devices, multiple platforms, and multiple identities across an app. Developers were working around limitations constantly, and it created real product and compliance risk for OneSignal long-term.",
    approach:
      "I partnered deeply with the SDK team to understand the technical constraints before defining requirements. We built in three phases — Alpha for early feedback, two Beta rounds for iteration, and GA with a full migration guide and documentation — to reduce risk and gather signal at every step.",
    built: [
      "New user-centric identity model replacing the legacy device model",
      "SDK updates across iOS, Android, and Web",
      "Migration guide and documentation for existing customers",
      "Internal tooling to support the SDK team's development workflow",
      "Alpha (Jan 2023), Beta 1 (Feb), Beta 2 (May), GA (Aug 2023)",
    ],
    outcome:
      "The new model shipped end-to-end — touching all APIs, SDKs, and UX across the platform — coordinating 20+ engineers across 8 product pods with a backwards-compatible migration path for a platform used by 1 in 5 apps in the App Store. Custom Events was directly unlocked as a downstream result, and the new identity layer expanded enterprise sales opportunities that weren't possible before.",
    links: [
      {
        label: "Migration Guide",
        url: "https://documentation.onesignal.com/docs/en/user-model-migration-guide#what-is-the-user-model",
      },
    ],
  },
  {
    slug: "event-streams",
    title: "Event Streams & Webhooks",
    company: "OneSignal",
    type: "case-study",
    tagline: "A native webhook platform delivering millions of events per second. $1M in revenue in year one, and a consistent factor in closing enterprise deals.",
    tags: ["Infrastructure", "Data Products", "Integrations"],
    timeline: "June 2023 – September 2024",
    role: "Product Manager",
    summary:
      "Led the build of a webhook platform delivering millions of events per second, giving customers a direct path to their engagement data without routing through expensive CDP integrations. Event Streams drove $1M in revenue in its first year and became a consistent factor in closing enterprise deals.",
    problem:
      "Customers had no reliable way to get real-time event data out of OneSignal and into their own systems. Existing export mechanisms were batch-based and slow. As OneSignal's scale grew, the gap between what customers needed and what was available widened significantly.",
    approach:
      "We approached this in arcs — starting with Journey Webhooks as the first use case, then expanding to message and user events, while simultaneously architecting the delivery infrastructure needed to handle the volume. Each phase informed the next.",
    built: [
      "Journey Webhooks — Private Beta (Apr 2023) → GA (Jul 2023)",
      "Snowflake Integration for Message Events export — Private Beta (Jun 2023)",
      "Event Webhooks — Beta (Sep 2023) → GA (Sep 2024)",
      "Webhook delivery service — architected with engineering to handle billions of events per minute using a queueing system (Jun 2024)",
      "CDP Event Export integrations — Mixpanel, Amplitude, Segment (Dec 2023)",
    ],
    outcome:
      "The webhook platform drove $1M in revenue in the first year, with continued growth and strong adoption among enterprise and developer customers. Event Streams became a key factor in closing enterprise deals — giving customers a new level of insight and control over their data that wasn't possible before.",
    links: [
      {
        label: "Journeys Webhook Docs",
        url: "https://documentation.onesignal.com/docs/en/journeys-webhook",
      },
      {
        label: "Event Streams Docs",
        url: "https://documentation.onesignal.com/docs/en/event-streams",
      },
    ],
  },
  {
    slug: "custom-events",
    title: "Custom Events",
    company: "OneSignal",
    type: "case-study",
    tagline: "Led Custom Events from inception through GA — 97 customer organizations ingesting 377M events weekly within months of launch.",
    tags: ["Data Ingestion", "CDPs", "Developer Tools", "Alpha → GA"],
    timeline: "December 2024 – September 2025",
    role: "Product Manager",
    summary:
      "Led Custom Events from inception through GA, shipping support for complex JSON event objects ingested from 25+ sources and used for event-driven segmentation and journey triggers. Within months of launch, 97 customer organizations were ingesting 377M events weekly, putting OneSignal in direct competition with larger enterprise engagement platforms.",
    problem:
      "Customers were losing context converting rich event data from tools like Amplitude, Mixpanel, and Segment into flat key-value Data Tags. OneSignal's existing tagging model couldn't represent the structure, timing, or relationships in that data — and customers knew it.",
    approach:
      "Launched in three phases: Alpha (API ingestion), Beta (CDP integrations), GA (data warehouse support via Census and others). Used an AI-led process to build out the Events Index documentation at scale.",
    built: [
      "Custom Events Ingestion API — Alpha (Apr 2025)",
      "CDP ingestion support (Apr 2025)",
      "Data warehouse ingestion via Census (Apr 2025)",
      "Events Index — largely AI-led documentation process",
      "AI-powered intent-led onboarding prototype",
      "Custom Events Beta (Jun 2025) → GA (Sep 2025)",
      "Pricing model updates to support Custom Events",
    ],
    outcome:
      "97 customer orgs were using the product within weeks of GA, with approximately 377 million custom events ingested weekly and growing. Bitcoin.com reported improved user engagement. Sales teams cited Custom Events as bringing OneSignal toe-to-toe with larger enterprise engagement platforms.",
    links: [
      {
        label: "Custom Events Docs",
        url: "https://documentation.onesignal.com/docs/en/custom-events",
      },
    ],
  },
  {
    slug: "users-to-contexts",
    title: "Users to Contexts",
    company: "LaunchDarkly",
    type: "case-study",
    tagline: "Owned the targeting layer of LaunchDarkly's migration from Users to Contexts, removing a conceptual barrier that had been limiting the platform's credibility with sophisticated engineering customers.",
    tags: ["Platform", "Developer Experience", "Data Model"],
    timeline: "September 2021 – January 2023",
    role: "Product Manager",
    summary:
      "Owned the targeting and visibility layer of LaunchDarkly's migration from 'Users' to 'Contexts,' a foundational change touching every part of the product across nearly every team. The new model removed a conceptual barrier that had been limiting the platform's credibility with sophisticated engineering customers.",
    problem:
      "LaunchDarkly's targeting was built around a single \"user\" entity. But modern apps need to target feature flags at many kinds of things — companies, devices, API consumers, anonymous sessions. The user model was a ceiling customers kept hitting.",
    approach:
      "I was one of the lead PMs on the initiative, owning flag visibility — how flags are targeted and the user-facing (now context-facing) parts of the product. Nearly every team at LaunchDarkly contributed. I worked closely with engineering and design to define the migration path and ensure the new model was both flexible enough for power users and approachable for teams new to multi-context targeting.",
    built: [
      "New multi-context targeting model replacing the legacy user model",
      "Migration path for existing customers",
      "Documentation and developer guidance",
    ],
    outcome:
      "The initiative meaningfully improved platform clarity for power users and opened up new targeting use cases that weren't possible under the old model. The full scope shipped after my tenure ended in January 2023.",
    links: [],
  },
  {
    slug: "hearsay-messaging",
    title: "Messaging & Communications Platform",
    company: "Hearsay Systems",
    type: "case-study",
    tagline: "Built Hearsay Relate into a mature enterprise product over two years. Revenue doubled, NPS up 15 points.",
    tags: ["Enterprise", "Compliance", "Customer Communications", "Long-term Ownership"],
    timeline: "April 2019 – April 2021",
    role: "Senior Product Manager",
    summary:
      "Built Hearsay Relate into a mature enterprise product over two years, shipping across the full communication lifecycle for financial advisors and insurance agents operating under strict compliance requirements. Revenue doubled, NPS improved by 15 points, and the customer advisory board I built became a model for how the broader team approached customer engagement.",
    problem:
      "The product had strong early traction but needed real investment to grow up. There was a culture of saying yes to every customer request, no long-term vision, and a collaboration process between engineering, design, and product that slowed everything down.",
    approach:
      "I focused on three things in parallel: build the right things (roadmap and vision), build them the right way (process and team health), and keep customers close (Customer Advisory Council, direct relationships). I pushed for a long-term vision even when it was uncomfortable.",
    built: [
      "Desktop Calling (VOIP) and Voicemail",
      "International Calling & Texting",
      "Scheduled Messages",
      "Biometric Authentication & In-App PIN",
      "MMS on Mobile",
      "Inbound Call Handling and Caller ID",
      "Auto-reply and Out-of-Office features",
      "Compliance portal with message redaction",
      "Contact management improvements",
      "Restructured engineering/design/product collaboration process",
      "Customer Advisory Council",
    ],
    outcome:
      "Doubled revenue for the Relate product over two years. Signed and grew 5 major enterprise customers; NPS improved approximately 15 points. Shifted the team culture away from reactive \"yes\" toward a long-term vision with real buy-in, and built lasting customer relationships that informed the roadmap for years.",
    links: [],
  },
  {
    slug: "fat-wave",
    title: "Fat Wave",
    company: undefined,
    type: "personal",
    tagline: "A website builder built around how small businesses actually run.",
    tags: ["AI", "Small Business", "Payments", "In Progress"],
    timeline: "2025 – Present",
    role: "Co-founder & Product",
    url: "https://fatwave.ai",
    summary:
      "Fat Wave is a website builder for small business owners — built around the things they actually need to run the public-facing side of their business. From recurring payments to communicating with patrons, it's designed for the owner, not the developer.",
    problem:
      "Most website builders are built for designers and developers, or they're so generic that small business owners spend hours fighting the tool instead of running their business. The real need is something that starts from how a small business operates — recurring payments, patron communication, information — and builds the website around that.",
    approach:
      "Building with my partner, using AI to accelerate development and design. Focused on the small business owner as the primary user — someone who knows their business deeply but shouldn't need to know anything about websites.",
    built: ["In progress."],
    outcome: "In progress.",
    links: [],
  },
  {
    slug: "next-size",
    title: "Next Size",
    company: undefined,
    type: "personal",
    tagline: "Clothing size tracking for kids, so you always know what they need next.",
    tags: ["AI", "Consumer", "Parenting", "In Progress"],
    timeline: "2025 – Present",
    role: "Founder & Product",
    url: "https://nextsize.clothing",
    summary:
      "Next Size helps parents track what clothing their kids have, what fits, and what they'll need next. Built to eliminate the chaos of kid clothing — the random sizes, the seasonal gaps, the hand-me-down piles.",
    problem:
      "Parents constantly overbuy, underbuy, or forget what their kids actually need. There's no good way to track what fits, what's coming, and what gaps need filling.",
    approach:
      "Building with AI to make the tracking fast and the recommendations smart. Focused on the parent who just wants to know: what does my kid actually need right now?",
    built: ["In progress."],
    outcome: "In progress.",
    links: [],
  },
  {
    slug: "kitchen-land",
    title: "Kitchen Land",
    company: undefined,
    type: "personal",
    tagline: "Meal planning built around your actual kitchen, your constraints, and your favorite chefs.",
    tags: ["AI", "Consumer", "Meal Planning", "In Progress"],
    timeline: "2025 – Present",
    role: "Founder & Product",
    url: "https://kitchen.land",
    summary:
      "Kitchen Land is a meal planning app built around your actual kitchen. It tracks your inventory, makes it easy to log incoming groceries, and plans meals around real constraints — use the most perishable items from your CSA first, make something easy on Monday, draw inspiration from your favorite cookbooks and chefs.",
    problem:
      "Meal planning apps are either too rigid (preset plans that ignore what you have) or too open-ended (blank-slate recipe browsers). The real need is something that starts from your kitchen and your life, and meets you there.",
    approach:
      "Building with Claude as a collaborator. Starting with the inventory and constraint logic as the core, and building the inspiration layer (chefs, cookbooks) on top of a foundation that actually knows what you have.",
    built: ["In progress."],
    outcome: "In progress.",
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
