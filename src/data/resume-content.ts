// Single source of truth for resume content.
// Edit here — both the /resume page and the PDF download will update automatically.

export const resumeBodyHtml = `
<h1>Amanda Moreland</h1>
<div class="subtitle">Product Leader</div>
<div class="contact">
  585-797-7879 &middot; <a href="mailto:amanda.m.moreland@gmail.com">amanda.m.moreland@gmail.com</a> &middot; <a href="https://linkedin.com/in/amoreland">linkedin.com/in/amoreland</a> &middot; <a href="https://amandamore.land">amandamore.land</a> &middot; California
</div>

<h2>Summary</h2>
<p>Ten years of product work at high-growth software companies. I've built new products, reworked pricing models, and shipped data platforms processing hundreds of millions of events.</p>

<h2>Experience</h2>

<h3>Coast App</h3>
<div class="dates">November 2025 &ndash; April 2026</div>
<div class="company">Product Manager (First Product Hire)</div>
<ul>
  <li>Hired to build the product function from scratch at a maintenance management platform with no prior product management, roadmapping, or structured customer communication.</li>
  <li>Launched the Public API to beta and a Zapier integration. Established roadmapping and feedback processes at an organization in early stages of adopting formal product discipline.</li>
</ul>

<h3>OneSignal</h3>
<div class="dates">May 2022 &ndash; November 2025</div>
<div class="company">Principal Product Manager (Product Lead, Data &amp; Integrations)</div>
<ul>
  <li>Owned data integrations, APIs/SDKs, platform architecture, and monetization at a multi-channel engagement platform. Three teams, 16 engineers, one designer.</li>
  <li>Pushed AI-assisted development into the team's workflow (Claude Code, V0, LLMs for docs). Shipped Custom Events in roughly half the typical timeline; reached 100 customers across crypto, gaming, and consumer apps, ingesting 400M events weekly at time of launch (September 2025).</li>
  <li>Rebuilt OneSignal's data model from device-centric to person-centric, migrating billions of devices over a year. The old model couldn't support multi-channel customers; the new one could.</li>
  <li>Built Event Streams (event webhook) from scratch, a platform delivering millions of events per second. Customers were paying CDPs just to access their own engagement data; we gave them a direct pipe. $1M revenue in year one, with deals ranging from low thousands to $250K.</li>
  <li>Identified an 11% revenue risk from a Google platform change, then designed a new pricing model with the CEO. Shipped in 10 weeks; 40% of enterprise customers migrated within a year.</li>
  <li>Built co-sell partnerships with Snowflake, Amplitude, HubSpot, Segment, and others. Shared pipeline, joint sales calls. 20% increase in ARR.</li>
  <li>Built audit logs: immutable records of all user activity, exportable and API-accessible, supporting SOC 2 and HIPAA compliance.</li>
  <li>Introduced more complex role-based access controls at app and org levels, adding Editor and Viewer roles with granular permissions.</li>
  <li>Mentored six PMs, engineers, and tech leads. Multiple promotions, and several took on larger product areas as a result.</li>
</ul>

<h3>LaunchDarkly</h3>
<div class="dates">April 2021 &ndash; April 2022</div>
<div class="company">Senior Product Manager</div>
<ul>
  <li>Replaced LaunchDarkly's individual-user model with a flexible "Contexts" system that could target servers, devices, households, automated systems, and more. The old model only understood people; the new one worked for anything.</li>
  <li>Launched the company's first audience integration (Amplitude) and built the pattern for additional data partnerships.</li>
</ul>

<h3>Hearsay Systems</h3>
<div class="dates">April 2019 &ndash; April 2021</div>
<div class="company">Senior Product Manager</div>
<ul>
  <li>Led Hearsay's fastest-growing product, a compliant communications platform for financial services, shipping messaging, voice, social, and CRM features under strict regulatory requirements.</li>
  <li>Founded a quarterly customer advisory board with Allstate, Fidelity, Wells Fargo, and American Family Insurance. It shaped 70% of the roadmap, including features like DND mode and compliance tooling. 2x revenue growth, NPS up 15 points.</li>
</ul>

<h3>Evidation Health</h3>
<div class="dates">June 2018 &ndash; April 2019</div>
<div class="company">Associate Product Manager</div>
<ul>
  <li>Led a brand pivot for a consumer health app with ~500K users, then implemented a targeting system that increased clinical study participation by 30% in three months.</li>
</ul>

<h3>Twilio</h3>
<div class="dates">February 2016 &ndash; May 2018</div>
<div class="company">Technical Program Manager</div>
<ul>
  <li>Joined to build financial data pipelines processing 100M+ transactions/day, partnering across Finance, Engineering, BI, and Data Platform.</li>
</ul>

<h2>Education</h2>
<h3>St. Lawrence University</h3>
<div class="edu-detail">B.S. Biology, Minors in Chemistry and Film Studies</div>

<h2>Personal Projects</h2>
<ul>
  <li><strong>Next Size</strong> (nextsize.clothing): Kids' clothing inventory app with AI-powered voice logging (Claude) and photo matching (Claude Vision &rarr; Gemini). Expo + Supabase. Available on web and iOS TestFlight.</li>
  <li><strong>Kitchen Land</strong> (kitchen.land): AI meal planning and kitchen inventory app. Claude for AI-powered voice logging for adding inventory, meal plan generation. Available on web.</li>
</ul>

<h2>Skills</h2>
<p class="skills">Product strategy, 0-to-1 development, pricing and monetization, platform architecture, API and SDK design, data integrations, AI-driven development, competitive analysis, co-sell partnerships, go-to-market strategy, enterprise sales, stakeholder management, cross-functional collaboration, user research, data analysis, agile development, OKRs</p>
`;

export const resumeCss = `
  body, .resume-body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 40px 24px 60px;
    color: #1a1a1a;
    line-height: 1.5;
    font-size: 14px;
    background: #fff;
  }
  h1 { font-size: 1.8rem; font-weight: 700; margin: 0 0 4px; }
  .subtitle { font-size: 1rem; color: #555; margin-bottom: 8px; }
  .contact { font-size: 0.78rem; color: #555; margin-bottom: 24px; white-space: nowrap; }
  .contact a { color: #555; text-decoration: underline; }
  h2 {
    font-size: 1.05rem; font-weight: 700;
    border-bottom: 1px solid #ddd; padding-bottom: 4px;
    margin-top: 22px; margin-bottom: 10px;
  }
  h3 { font-size: 0.95rem; font-weight: 700; margin: 16px 0 1px; }
  .dates { font-size: 0.85rem; color: #555; margin-bottom: 1px; }
  .company { font-size: 0.9rem; color: #555; margin-bottom: 4px; }
  .scope { font-style: italic; color: #444; margin-bottom: 6px; }
  ul { padding-left: 18px; margin: 4px 0 0; list-style-type: disc; }
  li { margin-bottom: 4px; }
  .skills { line-height: 1.6; }
  .edu-detail { color: #555; font-size: 0.9rem; }
`;
