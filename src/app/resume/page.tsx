"use client";

import Nav from "@/components/Nav";

const css = `
  .resume-body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 40px 24px 60px;
    color: #1a1a1a;
    line-height: 1.5;
    font-size: 14px;
    background: #fff;
  }
  .resume-body h1 {
    font-size: 1.8rem;
    font-weight: 700;
    margin: 0 0 4px;
  }
  .resume-body .subtitle {
    font-size: 1rem;
    color: #555;
    margin-bottom: 8px;
  }
  .resume-body .contact {
    font-size: 0.85rem;
    color: #555;
    margin-bottom: 24px;
  }
  .resume-body .contact a {
    color: #555;
    text-decoration: underline;
  }
  .resume-body h2 {
    font-size: 1.05rem;
    font-weight: 700;
    border-bottom: 1px solid #ddd;
    padding-bottom: 4px;
    margin-top: 22px;
    margin-bottom: 10px;
  }
  .resume-body h3 {
    font-size: 0.95rem;
    font-weight: 700;
    margin: 16px 0 1px;
  }
  .resume-body .dates {
    font-size: 0.85rem;
    color: #555;
    margin-bottom: 1px;
  }
  .resume-body .company {
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 4px;
  }
  .resume-body .scope {
    font-style: italic;
    color: #444;
    margin-bottom: 6px;
  }
  .resume-body ul {
    padding-left: 18px;
    margin: 4px 0 0;
    list-style-type: disc;
  }
  .resume-body li {
    margin-bottom: 4px;
  }
  .resume-body .skills {
    line-height: 1.6;
  }
  .resume-body .edu-detail {
    color: #555;
    font-size: 0.9rem;
  }
  @media print {
    .resume-body { padding: 0; font-size: 12.5px; }
    .resume-body h2 { margin-top: 16px; }
    .no-print { display: none; }
  }
  @media (max-width: 600px) {
    .resume-body { padding: 24px 16px 40px; }
    .resume-body h1 { font-size: 1.6rem; }
  }
`;

export default function ResumePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Nav />
      <div style={{ background: "#fff", minHeight: "100vh", paddingTop: "80px" }}>
        <div className="no-print" style={{ maxWidth: "800px", margin: "0 auto", padding: "16px 24px 0", display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={() => window.print()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.85rem",
              color: "#555",
              border: "1px solid #ddd",
              borderRadius: "999px",
              padding: "6px 14px",
              background: "none",
              cursor: "pointer",
            }}
          >
            ↓ Download PDF
          </button>
        </div>
        <div className="resume-body">

          <h1>Amanda Moreland</h1>
          <div className="subtitle">Product Leader</div>
          <div className="contact">
            585-797-7879 · <a href="mailto:amanda.m.moreland@gmail.com">amanda.m.moreland@gmail.com</a> · <a href="https://linkedin.com/in/amoreland">linkedin.com/in/amoreland</a> · <a href="https://amandamore.land">amandamore.land</a> · California
          </div>

          <h2>Summary</h2>
          <p>Ten years of product work at high-growth software companies. I&apos;ve built new products, reworked pricing models, and shipped data platforms processing hundreds of millions of events. I gravitate toward hard technical problems with clear customer value.</p>

          <h2>Experience</h2>

          <h3>OneSignal</h3>
          <div className="dates">2022 – 2025</div>
          <div className="company">Principal Product Manager (Product Lead, Data &amp; Integrations)</div>
          <ul>
            <li>Owned data integrations, APIs/SDKs, platform architecture, and monetization at a multi-channel engagement platform. Three teams, 16 engineers, one designer.</li>
            <li>Pushed AI-assisted development into the team&apos;s workflow (Claude Code, V0, LLMs for docs). Shipped Custom Events in roughly half the typical timeline; reached 100 customers across crypto, gaming, and consumer apps, ingesting 400M events weekly at time of launch (September 2025).</li>
            <li>Rebuilt OneSignal&apos;s data model from device-centric to person-centric, migrating billions of devices over a year. The old model couldn&apos;t support enterprise customers; the new one could.</li>
            <li>Built Event Streams from scratch, a platform delivering millions of events per second. Customers were paying CDPs just to access their own engagement data; we gave them a direct pipe. $1M revenue in year one, with deals ranging from low thousands to $250K.</li>
            <li>Identified an 11% revenue risk from a Google platform change, then designed a new pricing model with the CEO. Shipped in 10 weeks; 40% of enterprise customers migrated within a year.</li>
            <li>Built co-sell partnerships with Snowflake, Amplitude, HubSpot, Segment, and others. Shared pipeline, joint sales calls. 20% increase in ARR.</li>
            <li>Mentored six PMs, engineers, and tech leads. Multiple promotions, and several took on larger product areas as a result.</li>
          </ul>

          <h3>LaunchDarkly</h3>
          <div className="dates">2021 – 2022</div>
          <div className="company">Senior Product Manager</div>
          <ul>
            <li>Replaced LaunchDarkly&apos;s individual-user model with a flexible &quot;Contexts&quot; system that could target servers, devices, households, automated systems, and more. The old model only understood people; the new one worked for anything.</li>
            <li>Launched the company&apos;s first audience integration (Amplitude) and built the pattern for additional data partnerships.</li>
          </ul>

          <h3>Hearsay Systems</h3>
          <div className="dates">2019 – 2021</div>
          <div className="company">Senior Product Manager</div>
          <ul>
            <li>Led Hearsay&apos;s fastest-growing product, a compliant communications platform for financial services, shipping messaging, voice, social, and CRM features under strict regulatory requirements.</li>
            <li>Founded a quarterly customer advisory board with Allstate, Fidelity, Wells Fargo, and American Family Insurance. It shaped 70% of the roadmap, including features like DND mode and compliance tooling. 2x revenue growth, NPS up 15 points.</li>
          </ul>

          <h3>Evidation Health</h3>
          <div className="dates">2018 – 2019</div>
          <div className="company">Associate Product Manager</div>
          <ul>
            <li>Led a brand pivot for a consumer health app with ~500K users, then implemented a targeting system that increased clinical study participation by 30% in three months.</li>
          </ul>

          <h3>Twilio</h3>
          <div className="dates">2016 – 2018</div>
          <div className="company">Technical Program Manager</div>
          <ul>
            <li>Joined to build financial data pipelines processing 100M+ transactions/day, partnering across Finance, Engineering, BI, and Data Platform.</li>
          </ul>

          <h2>Education</h2>
          <h3>St. Lawrence University</h3>
          <div className="edu-detail">B.S. Biology, Minors in Chemistry and Film Studies</div>

          <h2>Skills</h2>
          <p className="skills">Product strategy, 0-to-1 development, pricing and monetization, platform architecture, API and SDK design, data integrations, AI-driven development, competitive analysis, co-sell partnerships, go-to-market strategy, enterprise sales, stakeholder management, cross-functional collaboration, user research, data analysis, agile development, OKRs</p>

        </div>
      </div>
    </>
  );
}
