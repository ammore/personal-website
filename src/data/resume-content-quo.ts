// Tailored resume variant for an unlisted page (/resume-quo).
// The main resume lives in ./resume-content.ts. This file is independent of it.
// Contact info comes from ./contact.ts.

import { contact, mailtoHref } from "./contact";
import { resumeCss } from "./resume-content";

export const resumeBodyHtml = `
<h1>Amanda Moreland</h1>
<div class="subtitle">Product Leader</div>
<div class="contact">
  ${contact.phone} &middot; <a href="${mailtoHref}">${contact.email}</a> &middot; <a href="${contact.linkedin.url}">${contact.linkedin.display}</a> &middot; <a href="${contact.website.url}">${contact.website.display}</a> &middot; ${contact.location}
</div>

<h2>Summary</h2>
<p class="summary-text">Ten years in product working on native iOS and Android apps, real-time messaging platforms, and mobile SDKs at Coast, OneSignal, LaunchDarkly, Hearsay, and Twilio. I have owned consumer and B2B mobile apps, split a React Native app into native iOS and Android builds, and built the mobile SDK and push foundations used across thousands of apps.</p>

<h2>Experience</h2>

<div class="job">
  <div class="company">Coast App</div>
  <div class="dates">November 2025 &ndash; April 2026</div>
  <div class="role-title">Product Manager (First Product Hire)</div>
  <ul>
    <li>Led the move from Coast's React Native app to separate native iOS and Android apps, working closely with engineering on architecture, performance, and release quality.</li>
    <li>Built the product function from scratch and launched Coast's Public API beta alongside partner integrations.</li>
  </ul>
</div>

<div class="job">
  <div class="company">OneSignal</div>
  <div class="dates">May 2022 &ndash; November 2025</div>
  <div class="role-title">Principal Product Manager (Product Lead, Data Platform &amp; Integrations)</div>
  <ul>
    <li>Owned external APIs, iOS and Android SDKs, data integrations, and platform architecture for a push, SMS, and in-app messaging platform used in 1 in 5 mobile apps. Led three teams (16 engineers, 1 designer).</li>
    <li>Rebuilt OneSignal's core data model from device-based to person-based, migrating billions of identities over a year. Fixed cross-device sync, permissions, and identity state across every downstream product surface.</li>
    <li>Rebuilt and standardized the integrations platform across 10+ partner connectors including Segment, Amplitude, Mixpanel, HubSpot, Snowflake, BigQuery, and Databricks. Replaced one-off builds with a repeatable partner pattern that lifted ARR by 20%.</li>
    <li>Built Event Streams from scratch to $1M ARR in year one, handling ~100K events/sec at steady state and bursts up to 2M/sec. Partnered with engineering on retry logic and a capture layer so customers lost zero events during traffic spikes or downstream outages.</li>
    <li>Owned enterprise access and security foundations (API keys, RBAC, SSO, and SOC 2/HIPAA audit logs), and reworked pricing and packaging in 10 weeks when a platform shift put 11% of revenue at risk.</li>
  </ul>
</div>

<div class="job">
  <div class="company">LaunchDarkly</div>
  <div class="dates">April 2021 &ndash; April 2022</div>
  <div class="role-title">Senior Product Manager</div>
  <ul>
    <li>Replaced LaunchDarkly's user-only model with a flexible "Contexts" system so teams could target devices, mobile apps, servers, and custom entities across SDKs.</li>
    <li>Launched the company's first audience integration (Amplitude) and built the pattern for additional data partnerships.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Hearsay Systems</div>
  <div class="dates">April 2019 &ndash; April 2021</div>
  <div class="role-title">Senior Product Manager</div>
  <ul>
    <li>Led product for Relate, Hearsay's fastest-growing compliant texting, voice, and CRM app for financial advisors. Managed the roadmap across mobile, web, and backend (10 engineers).</li>
    <li>Shipped biometric and PIN login, Do Not Disturb mode, remote device management, and a companion web app, balancing mobile-first workflows with desktop needs.</li>
    <li>Started a quarterly customer advisory board with Allstate, Fidelity, Wells Fargo, and American Family Insurance that shaped 70% of the roadmap. Grew revenue 2x, increased DAU by 20%, and raised NPS by 15+ points.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Evidation Health</div>
  <div class="dates">June 2018 &ndash; April 2019</div>
  <div class="role-title">Associate Product Manager</div>
  <ul>
    <li>Led product for My Achievement, a consumer iOS, Android, and web health app with ~500K users, working with 6 engineers (2 mobile, 2 web, 2 backend).</li>
    <li>Ran a full UX refresh and brand pivot from a rewards app to a healthcare partner, and built a targeting system that lifted clinical study sign-ups by 30% in three months.</li>
    <li>Set up a live-app bug triage workflow with Support, cutting average bug fix time from weeks to under 24 hours.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Twilio</div>
  <div class="dates">February 2016 &ndash; May 2018</div>
  <div class="role-title">Technical Program Manager</div>
  <ul>
    <li>Worked with Super Network (telecom), Messaging Engineering, and Data Platform to build real-time pipelines handling 100M+ messages and transactions a day. Tracked deliverability, network errors, and telecom costs across 8 carrier data streams.</li>
    <li>Joined pre-IPO to own cost reconciliation. Identified a systemic data gap and created a cross-org program to solve it.</li>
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
  <p><strong>Next Size</strong> (nextsize.clothing): Built an iOS (TestFlight) and web app solo with Expo, Supabase, and Claude Code to track kids' hand-me-downs. Uses Claude for voice logging and vision models for photo matching so parents can log a bin of clothes in two minutes.</p>
  <p><strong>Kitchen Land</strong> (kitchen.land): AI meal planning and kitchen inventory app with AI-powered voice logging (Claude) for adding inventory and meal plan generation. Available on web.</p>
</div>

<h2>Skills</h2>
<p class="skills-text">Product strategy, 0-to-1 development, pricing and monetization, platform architecture, API and SDK design, data integrations, AI-driven development, competitive analysis, co-sell partnerships, go-to-market strategy, enterprise sales, stakeholder management, cross-functional collaboration, user research, data analysis, agile development, SQL, OKRs</p>
`;

export { resumeCss };
