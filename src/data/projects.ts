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
  status?: string;
  url?: string;
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "user-model",
    title: "User Model",
    company: "OneSignal",
    type: "case-study",
    tagline:
      "End-to-end redesign of OneSignal's core data model from devices to users, enabling Custom Events, Event Streams, and enterprise deals the old architecture couldn't support.",
    tags: ["Data Infrastructure", "Developer Tools", "Alpha → GA"],
    timeline: "May 2022 to August 2023",
    role: "Product Manager",
    summary:
      "Led the redesign of OneSignal's core data model from devices to users, coordinating across 6 product pods and shipping new APIs, SDKs, and UX across every platform. The new model unlocked Custom Events, Event Streams, and new integrations, and opened up enterprise deals the old architecture couldn't support.",
    problem:
      "OneSignal's device-centric data model didn't reflect how modern apps think about users. A single person might have multiple devices, platforms, and identities across an app. Developers were constantly working around those limits, and it created real product and compliance risk for OneSignal over the long term.",
    approach:
      "I partnered closely with the SDK team to understand the technical constraints before defining requirements. We rolled it out in three phases: Alpha for early feedback, two Beta rounds for iteration, and GA with a full migration guide and docs to keep risk low and gather signal at every step.",
    built: [
      "New user-centric identity model replacing the legacy device model",
      "SDK updates across iOS, Android, and Web",
      "Migration guide and documentation for existing customers",
      "Internal tooling to support the SDK team's development workflow",
      "Alpha (Jan 2023), Beta 1 (Feb), Beta 2 (May), GA (Aug 2023)",
    ],
    outcome:
      "The new model shipped across all APIs, SDKs, and UX, coordinating 20+ engineers across 8 product pods with a backwards-compatible migration path for a platform used by 1 in 5 apps in the App Store. It directly unlocked Custom Events and expanded enterprise sales opportunities that weren't possible before.",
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
    tagline:
      "A native webhook platform delivering millions of events per second. $1M in revenue in year one, and a consistent factor in closing enterprise deals.",
    tags: ["Infrastructure", "Data Products", "Integrations"],
    timeline: "June 2023 to September 2024",
    role: "Product Manager",
    summary:
      "Led the build of a webhook platform delivering millions of events per second, giving customers a direct path to their engagement data without routing through expensive CDP integrations. Event Streams brought in $1M in revenue in its first year and became a regular factor in closing enterprise deals.",
    problem:
      "Customers had no reliable way to get real-time event data out of OneSignal and into their own systems. Existing exports were batch-based and slow. As OneSignal grew, the gap between what customers needed and what was available got wider.",
    approach:
      "We built it in stages, starting with Journey Webhooks as the first use case and then expanding to message and user events while architecting the delivery infrastructure needed for that volume. Each stage informed the next.",
    built: [
      "Journey Webhooks: Private Beta (Apr 2023) to GA (Jul 2023)",
      "Snowflake Integration for Message Events export: Private Beta (Jun 2023)",
      "Event Webhooks: Beta (Sep 2023) to GA (Sep 2024)",
      "Webhook delivery service architected with engineering to handle billions of events per minute using a queueing system (Jun 2024)",
      "CDP Event Export integrations: Mixpanel, Amplitude, Segment (Dec 2023)",
    ],
    outcome:
      "The webhook platform drove $1M in year-one revenue with strong adoption across enterprise and developer customers. Event Streams became a key factor in closing enterprise deals by giving customers direct, real-time control over their own data.",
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
    tagline:
      "Led Custom Events from inception through GA, reaching 97 customer organizations ingesting 377M events weekly within months of launch.",
    tags: ["Data Ingestion", "CDPs", "Developer Tools", "Alpha → GA"],
    timeline: "December 2024 to September 2025",
    role: "Product Manager",
    summary:
      "Led Custom Events from inception through GA, shipping support for complex JSON event objects ingested from 25+ sources and used for event-driven segmentation and journey triggers. Within months of launch, 97 customer organizations were ingesting 377M events weekly, putting OneSignal in direct competition with larger enterprise engagement platforms.",
    problem:
      "Customers were losing context converting rich event data from tools like Amplitude, Mixpanel, and Segment into flat key-value Data Tags. OneSignal's existing tagging model couldn't represent the structure, timing, or relationships in that data, and customers felt it.",
    approach:
      "Launched in three phases: Alpha (API ingestion), Beta (CDP integrations), and GA (data warehouse support via Census and others). Used an AI-led workflow to produce the Events Index documentation at scale.",
    built: [
      "Custom Events Ingestion API: Alpha (Apr 2025)",
      "CDP ingestion support (Apr 2025)",
      "Data warehouse ingestion via Census (Apr 2025)",
      "Events Index built with an AI-led documentation workflow",
      "AI-powered intent-led onboarding prototype",
      "Custom Events Beta (Jun 2025) to GA (Sep 2025)",
      "Pricing model updates to support Custom Events",
    ],
    outcome:
      "97 customer orgs were using the product within weeks of GA, ingesting roughly 377 million custom events weekly and growing. Bitcoin.com reported stronger user engagement, and sales teams cited Custom Events as putting OneSignal head-to-head with larger enterprise engagement platforms.",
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
    tagline:
      "Owned the targeting layer of LaunchDarkly's migration from Users to Contexts, removing a conceptual barrier that had limited the platform with sophisticated engineering teams.",
    tags: ["Platform", "Developer Experience", "Data Model"],
    timeline: "September 2021 to January 2023",
    role: "Product Manager",
    summary:
      "Owned the targeting and visibility layer of LaunchDarkly's migration from Users to Contexts, a foundational change touching nearly every part of the product. The new model removed a conceptual barrier that had been holding back credibility with sophisticated engineering customers.",
    problem:
      "LaunchDarkly's targeting was built around a single user entity. Modern apps need to target feature flags at many kinds of things: companies, devices, API consumers, and anonymous sessions. The old user model was a ceiling customers kept hitting.",
    approach:
      "I was one of the lead PMs on the initiative, owning flag visibility (how flags are targeted and the context-facing parts of the product). Nearly every team at LaunchDarkly contributed. I worked closely with engineering and design to define the migration path so the model stayed flexible for power users without overwhelming newer teams.",
    built: [
      "New multi-context targeting model replacing the legacy user model",
      "Migration path for existing customers",
      "Documentation and developer guidance",
    ],
    outcome:
      "The initiative made the platform much clearer for power users and unlocked targeting use cases that weren't possible under the old model. The full rollout wrapped up after my tenure ended in January 2023.",
    links: [],
  },
  {
    slug: "hearsay-messaging",
    title: "Messaging & Communications Platform",
    company: "Hearsay Systems",
    type: "case-study",
    tagline:
      "Built Hearsay Relate into a mature enterprise product over two years. Revenue doubled and NPS climbed 15 points.",
    tags: ["Enterprise", "Compliance", "Customer Communications", "Long-term Ownership"],
    timeline: "April 2019 to April 2021",
    role: "Senior Product Manager",
    summary:
      "Built Hearsay Relate into a mature enterprise product over two years, shipping across the full communication lifecycle for financial advisors and insurance agents under strict compliance requirements. Revenue doubled, NPS climbed 15 points, and the customer advisory board I started became a model for the rest of the org.",
    problem:
      "The product had strong early traction but needed real investment to grow up. There was a habit of saying yes to every customer request, no long-term vision, and a handoff process across engineering, design, and product that slowed everything down.",
    approach:
      "I focused on three things at once: building the right roadmap, fixing how product, design, and engineering worked together, and keeping customers close through a Customer Advisory Council and direct relationships. I pushed for a longer-term vision even when it was uncomfortable.",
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
      "Restructured engineering, design, and product collaboration process",
      "Customer Advisory Council",
    ],
    outcome:
      "Doubled revenue for the Relate product over two years, signed and grew 5 major enterprise customers, and raised NPS by roughly 15 points. Shifted the team away from reactive yeses toward a shared roadmap backed by real customer relationships.",
    links: [],
  },
  {
    slug: "next-size",
    title: "Next Size",
    company: undefined,
    type: "personal",
    status: "Web + iOS TestFlight",
    tagline:
      "Kids' clothing inventory and size-gap tracker with voice logging, so parents know what to grab when thrifting or buying ahead.",
    tags: ["AI", "Expo / React Native", "Consumer", "Voice"],
    timeline: "2025 to Present",
    role: "Founder & Builder",
    url: "https://nextsize.clothing",
    summary:
      "Next Size tracks what clothes your kids already have, looks ahead across upcoming sizes, and shows the exact gaps to fill next time you're at a thrift store or browsing Poshmark.",
    problem:
      "Parents constantly buy duplicates, miss seasonal staples, or lose track of hand-me-down piles across sizes. Spreadsheets and notes apps take too much effort to keep up while folding laundry or unpacking bags.",
    approach:
      "I built it around fast voice capture and simple look-ahead gap math. Using Expo (React Native and Web) lets one codebase run on mobile and web, with on-device speech recognition and Claude parsing spoken items into structured records.",
    built: [
      "Cross-platform Expo (React Native and Web) app with inventory, staples, size-gap analysis, and shopping list views",
      "On-device voice logging with Claude parsing into brand, size, condition, and source fields",
      "Multi-member household support with invite links and per-child look-ahead size windows",
      "Jest unit tests for gap logic and a Playwright end-to-end test suite",
    ],
    outcome:
      "Live on the web at app.nextsize.clothing and in active iOS TestFlight beta with real families.",
    links: [
      { label: "Landing Page", url: "https://nextsize.clothing" },
      { label: "Web App", url: "https://app.nextsize.clothing" },
    ],
  },
  {
    slug: "kitchen-land",
    title: "Kitchen Land",
    company: undefined,
    type: "personal",
    status: "Live Web Prototype",
    tagline:
      "Inventory-first, expiration-aware meal planning built around what's already in your fridge, your saved recipes, and your week's schedule.",
    tags: ["AI", "Next.js", "Consumer", "Claude"],
    timeline: "2025 to Present",
    role: "Founder & Builder",
    url: "https://kitchen.land",
    summary:
      "Kitchen Land tracks your kitchen inventory by perishability, imports recipes from URLs, photos, PDFs, or pasted text, and puts together a weekly meal plan that uses up what will go bad first.",
    problem:
      "Most meal planning apps either push rigid preset plans that ignore what's already in your fridge or drop you into a blank recipe browser. Real households need a planner that starts with CSA produce about to spoil and Monday nights when you only have 20 minutes.",
    approach:
      "Built in Next.js with Claude handling multimodal recipe extraction (URLs, cookbook photos, and PDFs), plain-text inventory parsing, and constraint-aware weekly meal plans, backed by Jest and Playwright tests.",
    built: [
      "Plain-text and Web Speech voice inventory capture with automatic perishability tiers",
      "Multimodal recipe importer supporting URLs, pasted text, cookbook photos, and PDFs with source file storage",
      "Weekly meal planner that accounts for perishables, per-day schedule notes, prep complexity, and one-day swaps",
      "Meal-plan-to-shopping-list workflow with Jest and Playwright test coverage",
    ],
    outcome:
      "Live web prototype at app.kitchen.land, used weekly and growing toward deterministic gap math and mobile.",
    links: [
      { label: "Landing Page", url: "https://kitchen.land" },
      { label: "Web App", url: "https://app.kitchen.land" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
