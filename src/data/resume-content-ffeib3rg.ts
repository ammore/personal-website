// Tailored resume variant for an unlisted page (/resume-ffeib3rg).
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
<p class="summary-text">Ten years of product work at high-growth software companies (OneSignal, LaunchDarkly, Twilio). I've rebuilt core data models, reworked pricing, and shipped observability and data platforms processing hundreds of millions of events. I'm focused on building products for developers and teams working directly with data and analytics.</p>

<h2>Experience</h2>

<div class="job">
  <div class="company">Coast App</div>
  <div class="dates">November 2025 &ndash; April 2026</div>
  <div class="role-title">Product Manager (First Product Hire)</div>
  <ul>
    <li>Joined as the first product hire at an early-stage operations platform; ran customer discovery to find the integrations customers asked for most and shipped the Public API (beta) and Zapier integration from 0 to 1.</li>
    <li>Built customer feedback loops with engineering so developers stayed close to user pain points without adding process.</li>
  </ul>
</div>

<div class="job">
  <div class="company">OneSignal</div>
  <div class="dates">May 2022 &ndash; November 2025</div>
  <div class="role-title">Principal Product Manager (Data Platform &amp; Integrations)</div>
  <ul>
    <li>Designed and shipped Custom Events (100 customers and 400M events/week at launch) across APIs, mobile and web SDKs, CDPs, and data warehouses. Built a customer-facing events index and observability layer so developers could monitor ingested events, check data volume, validate payloads, and troubleshoot on their own, increasing data trust and cutting support tickets.</li>
    <li>Used Honeycomb, Grafana, and Google Cloud logs alongside engineers to trace Sidekiq enqueue delays and API usage patterns, which shaped what we built into the customer-facing observability tools.</li>
    <li>Turned internal infrastructure into Event Streams, a self-serve event webhook product delivering millions of events/sec, generating $1M in year-one revenue (deals from low thousands to $250K). Customers no longer needed a CDP to access their own data, and built-in delivery logs let them monitor stream health and debug webhook failures themselves.</li>
    <li>Identified an 11% revenue risk from a Google platform change and partnered with the CEO to design and ship a new pricing model in 10 weeks; 40% of enterprise customers migrated within a year.</li>
    <li>Rebuilt OneSignal's core data model from device-centric to person-centric, defining how customer data was structured, validated, and trusted across billions of migrated records.</li>
    <li>Drove a 20% increase in ARR by growing first-party integrations from 3 to 26+ (including Snowflake, Amplitude, Mixpanel, HubSpot, and Segment) and running joint GTM.</li>
    <li>Mentored six PMs, engineers, and tech leads on product thinking and customer discovery, leading to multiple promotions and expanded ownership.</li>
    <li>Introduced AI-assisted development workflows to the team (Claude Code, v0, LLM-assisted docs).</li>
  </ul>
</div>

<div class="job">
  <div class="company">LaunchDarkly</div>
  <div class="dates">April 2021 &ndash; April 2022</div>
  <div class="role-title">Senior Product Manager (Flag Visibility &amp; User Data Platform)</div>
  <ul>
    <li>Owned the Flag Visibility product area; ran user research with developers on the debugger and user inspection workflows, shipping dashboard improvements that helped engineers diagnose flag behavior and find root-cause context faster.</li>
    <li>Re-architected LaunchDarkly's core data model from an individual-user schema to a flexible "Contexts" system capable of targeting servers, devices, services, and automated systems, defining migration tooling and adoption guidance for engineering teams.</li>
    <li>Scouted partnerships and shipped Synced Segments with Amplitude (LaunchDarkly's first audience integration), establishing the technical and commercial blueprint for subsequent data and analytics partnerships.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Hearsay Systems</div>
  <div class="dates">April 2019 &ndash; April 2021</div>
  <div class="role-title">Senior Product Manager</div>
  <ul>
    <li>Led Hearsay's fastest-growing compliant communications product for financial services; founded a customer advisory board (Allstate, Fidelity, Wells Fargo, American Family) that shaped 70% of the roadmap, driving 2x revenue growth and a +15 NPS lift.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Evidation Health</div>
  <div class="dates">June 2018 &ndash; April 2019</div>
  <div class="role-title">Associate Product Manager</div>
  <ul>
    <li>Led a consumer app repositioning (~500K users) and shipped a data-driven targeting system that increased clinical study participation by 30% in three months.</li>
  </ul>
</div>

<div class="job">
  <div class="company">Twilio</div>
  <div class="dates">February 2016 &ndash; May 2018</div>
  <div class="role-title">Technical Program Manager</div>
  <ul>
    <li>Identified a systemic pre-IPO cost-reconciliation gap and built financial data pipelines processing 100M+ transactions/day, partnering with Finance, Engineering, BI, and Data Platform, to power real-time cost optimization, forecasting, and executive reporting.</li>
  </ul>
</div>

<div class="page-break-before"></div>
<h2>Hands-On Building &amp; Personal Projects</h2>
<ul>
  <li><strong>Next Size (nextsize.clothing):</strong> Built and shipped a kids' clothing inventory app on web and iOS TestFlight using Expo, Supabase, and Claude Code, featuring AI voice logging (Claude) and photo matching (Gemini).</li>
  <li><strong>Kitchen Land (kitchen.land):</strong> Launched an AI meal planning and kitchen inventory web app using Supabase and Claude for voice-based inventory ingestion and automated meal plan generation.</li>
</ul>

<h2>Skills</h2>
<p class="skills-text">Honeycomb, Grafana, SQL, data modeling, event instrumentation, product analytics (activation, retention, churn), customer discovery, pricing and packaging, competitive analysis, 0-to-1 development, platform architecture, API and SDK design, data integrations, webhooks and streaming infrastructure, Claude Code, Expo, Supabase, AI-assisted workflows</p>

<h2>Education</h2>
<div class="education-entry">
  <div class="school">St. Lawrence University</div>
  <div class="degree">B.S. Biology, Minors in Chemistry and Film Studies</div>
</div>
`;

export { resumeCss };
