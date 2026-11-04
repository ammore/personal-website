// Single source of truth for resume content.
// Edit here — both the /resume page and the PDF download will update automatically.
// Contact info and profile links come from ./contact.ts — edit them there.

import { contact, mailtoHref } from "./contact";

export const resumeBodyHtml = `
<h1>Amanda Moreland</h1>
<div class="subtitle">Product Leader</div>
<div class="contact">
  ${contact.phone} &middot; <a href="${mailtoHref}">${contact.email}</a> &middot; <a href="${contact.linkedin.url}">${contact.linkedin.display}</a> &middot; <a href="${contact.website.url}">${contact.website.display}</a> &middot; ${contact.location}
</div>

<h2>Summary</h2>
<p class="summary-text">Ten years of product work at high-growth software companies. I've built new products, reworked pricing models, and shipped data platforms processing hundreds of millions of events.</p>

<h2>Experience</h2>

<div class="job">
  <div class="company">Coast App</div>
  <div class="dates">November 2025 &ndash; April 2026</div>
  <div class="role-title">Product Manager (First Product Hire)</div>
  <ul>
    <li>Hired to build the product function from scratch at a maintenance management platform with no prior product management, roadmapping, or structured customer communication.</li>
    <li>Launched the Public API to beta and a Zapier integration. Established roadmapping and feedback processes at an organization in early stages of adopting formal product discipline.</li>
  </ul>
</div>

<div class="job">
  <div class="company">OneSignal</div>
  <div class="dates">May 2022 &ndash; November 2025</div>
  <div class="role-title">Principal Product Manager (Product Lead, Data Platform &amp; Integrations)</div>
  <ul>
    <li>Owned data integrations, APIs/SDKs, platform architecture, and monetization at a marketing engagement platform. Three teams, 16 engineers, one designer.</li>
    <li>Pushed AI-assisted development into the team's workflow (Claude Code, V0, LLMs for docs).</li>
    <li>Designed and shipped Custom Events, an event instrumentation system that let customers define and collect behavioral data on their terms. 100 customers at launch, ingesting 400M events weekly.</li>
    <li>Rebuilt OneSignal's core data model from device-centric to person-centric, defining how customer data was structured, validated, and trusted across the platform. Migrated billions of records over a year to support omnichannel requirements.</li>
    <li>Turned internal data infrastructure into a customer-facing product: built Event Streams (event webhook) from scratch, delivering millions of events per second. Customers were paying CDPs just to access their own engagement data; we gave them a direct pipe. $1M revenue in year one, with deals ranging from low thousands to $250K.</li>
    <li>Identified an 11% revenue risk from a Google platform change, then designed a new pricing model with the CEO. Shipped in 10 weeks; 40% of enterprise customers migrated within a year.</li>
    <li>Built and improved integrations with Snowflake, Amplitude, Mixpanel, HubSpot, Segment, and others. Shared pipeline, joint sales calls. 20% increase in ARR.</li>
    <li>Built audit logs: immutable records of all user activity, exportable and API-accessible, supporting SOC 2 and HIPAA compliance.</li>
    <li>Introduced more complex role-based access controls at app and org levels, adding Editor and Viewer roles with granular permissions.</li>
    <li>Mentored six PMs, engineers, and tech leads. Multiple promotions, and several took on larger product areas as a result.</li>
  </ul>
</div>

<div class="job">
  <div class="company">LaunchDarkly</div>
  <div class="dates">April 2021 &ndash; April 2022</div>
  <div class="role-title">Senior Product Manager</div>
  <ul>
    <li>Replaced LaunchDarkly's individual-user model with a flexible "Contexts" system that could target servers, devices, households, automated systems, and more. The old model only understood people; the new one worked for anything.</li>
    <li>Launched the company's first audience integration (Amplitude) and built the pattern for additional data partnerships.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Hearsay Systems</div>
  <div class="dates">April 2019 &ndash; April 2021</div>
  <div class="role-title">Senior Product Manager</div>
  <ul>
    <li>Led Hearsay's fastest-growing product, a compliant communications platform for financial services, shipping messaging, voice, social, and CRM features under strict regulatory requirements.</li>
    <li>Founded a quarterly customer advisory board with Allstate, Fidelity, Wells Fargo, and American Family Insurance. It shaped 70% of the roadmap, including features like DND mode and compliance tooling. 2x revenue growth, NPS up 15 points.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Evidation Health</div>
  <div class="dates">June 2018 &ndash; April 2019</div>
  <div class="role-title">Associate Product Manager</div>
  <ul>
    <li>Led a brand pivot for a consumer health app with ~500K users, then implemented a targeting system that increased clinical study participation by 30% in three months.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Twilio</div>
  <div class="dates">February 2016 &ndash; May 2018</div>
  <div class="role-title">Technical Program Manager</div>
  <ul>
    <li>Joined pre-IPO to own cost reconciliation. Identified a systemic data gap and created a cross-org program to solve it.</li>
    <li>Built financial data pipelines processing 100M+ transactions/day, partnering across Finance, Engineering, BI, and Data Platform. Powered real-time cost optimization, forecasting, and executive reporting.</li>
  </ul>
</div>

<div class="page-break-before"></div>
<h2>Education</h2>
<div class="education-entry">
  <div class="school">St. Lawrence University</div>
  <div class="degree">B.S. Biology, Minors in Chemistry and Film Studies</div>
</div>

<h2>Personal Projects</h2>
<div class="projects-text">
  <p><strong>Next Size</strong> (nextsize.clothing): Kids' clothing inventory app with AI-powered voice logging (Claude) and photo matching (Claude Vision &rarr; Gemini). Expo + Supabase. Available on web and iOS TestFlight.</p>
  <p><strong>Kitchen Land</strong> (kitchen.land): AI meal planning and kitchen inventory app with AI-powered voice logging (Claude) for adding inventory and meal plan generation. Available on web.</p>
</div>

<h2>Skills</h2>
<p class="skills-text">Product strategy, 0-to-1 development, pricing and monetization, platform architecture, API and SDK design, data integrations, AI-driven development, competitive analysis, co-sell partnerships, go-to-market strategy, enterprise sales, stakeholder management, cross-functional collaboration, user research, data analysis, agile development, SQL, OKRs</p>
`;

export const resumeCss = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body, .resume-body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    color: #1a1a1a;
    line-height: 1.5;
    max-width: 800px;
    margin: 0 auto;
    padding: 36px 36px;
    font-size: 14px;
    background: #fff;
  }
  h1 { font-size: 28px; font-weight: 700; margin-bottom: 2px; letter-spacing: -0.5px; }
  .subtitle { font-size: 15px; color: #555; margin-bottom: 3px; }
  .contact { font-size: 13px; color: #555; margin-bottom: 24px; }
  .contact a { color: #555; text-decoration: underline; }
  h2 {
    font-size: 16px; font-weight: 700;
    margin-top: 20px; margin-bottom: 3px;
    padding-bottom: 4px; border-bottom: 1px solid #ddd;
  }
  .job { margin-top: 14px; }
  .company { font-size: 15px; font-weight: 700; }
  .dates { font-size: 13px; color: #555; margin-top: 1px; }
  .role-title { font-size: 14px; color: #333; margin-top: 1px; margin-bottom: 5px; }
  ul { padding-left: 18px; margin-top: 5px; list-style-type: disc; }
  li { margin-bottom: 5px; padding-left: 2px; }
  .summary-text { margin-top: 8px; margin-bottom: 6px; }
  .education-entry { margin-top: 12px; }
  .school { font-size: 15px; font-weight: 700; }
  .degree { font-size: 14px; color: #333; margin-top: 2px; }
  .skills-text { margin-top: 8px; }
  .projects-text { margin-top: 8px; }
  .projects-text p { margin-bottom: 5px; }
  .page-break-before { break-before: page; }
`;
