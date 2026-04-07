import Nav from "@/components/Nav";

export default function ResumePage() {
  return (
    <>
      <Nav />
      <div style={{
        background: "#fff",
        minHeight: "100vh",
        paddingTop: "80px",
      }}>
        <div style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
          maxWidth: "800px",
          margin: "0 auto",
          padding: "40px 24px 60px",
          color: "#1a1a1a",
          lineHeight: 1.6,
          fontSize: "15px",
          background: "#fff",
        }}>

          <h1 style={{ fontSize: "2rem", fontWeight: 700, margin: "0 0 4px" }}>Amanda Moreland</h1>
          <div style={{ fontSize: "1.1rem", color: "#555", marginBottom: "12px" }}>Principal Product Manager</div>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "32px" }}>
            585-797-7879 · <a href="mailto:amanda.m.moreland@gmail.com" style={{ color: "#555" }}>amanda.m.moreland@gmail.com</a> · <a href="https://linkedin.com/in/amoreland" style={{ color: "#555" }}>linkedin.com/in/amoreland</a> · <a href="https://amandamore.land" style={{ color: "#555" }}>amandamore.land</a> · California
          </div>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, borderBottom: "1px solid #ddd", paddingBottom: "6px", marginTop: "32px", marginBottom: "16px" }}>Summary</h2>
          <p>10 years shipping data infrastructure, integrations, and developer tools at high-growth SaaS companies, from pre-IPO Twilio to scaling OneSignal&apos;s enterprise business. Track record of launching 0-to-1 products, championing AI-driven development practices, redefining pricing models, and partnering cross-functionally to unlock new markets.</p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, borderBottom: "1px solid #ddd", paddingBottom: "6px", marginTop: "32px", marginBottom: "16px" }}>Experience</h2>

          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>Principal Product Manager</h3>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "2px" }}>2022 – 2025</div>
          <div style={{ fontSize: "0.95rem", color: "#555", marginBottom: "6px" }}>OneSignal</div>
          <p style={{ fontStyle: "italic", color: "#444", marginBottom: "10px" }}>Lead product manager for data integrations, developer experience (APIs, SDKs, tooling), platform architecture, and monetization at a multi-channel engagement platform. Coordinated across an SDK team of 8 engineers, a product engineering team of 5, 2 designers, a developer relations engineer, and 6 other product pods.</p>
          <ul style={{ paddingLeft: "20px", margin: "8px 0 0" }}>
            <li style={{ marginBottom: "6px" }}>Established a multi-year product strategy for integrations and event infrastructure by actively tracking competitors like Braze, Iterable, and MoEngage. Identified that OneSignal&apos;s advantage was speed and ease of setup but lacked the feature depth to land larger customers and serve increasingly sophisticated SMB use cases, then defined the product roadmap to close that gap.</li>
            <li style={{ marginBottom: "6px" }}>Led a foundational rebuild of OneSignal&apos;s data model (new APIs, SDKs, dashboard UX) from device-based to people-based. Secured executive buy-in on a migration approach that protected the existing installed base while keeping momentum with customers ready to adopt, expanding the addressable market and unlocking enterprise deals the old model couldn&apos;t support.</li>
            <li style={{ marginBottom: "6px" }}>Drove 0-to-1 development of Event Streams and webhooks, a platform capable of delivering millions of events per second. Built the business case by quantifying what customers were paying CDPs like Amplitude and Mixpanel just to access their own engagement data, then used those insights to shape pricing and positioning. Grew to $1M in revenue in its first year.</li>
            <li style={{ marginBottom: "6px" }}>Championed AI-driven development practices across the team, identifying and pushing adoption of tools like Claude Code and V0 for prototyping, LLMs for documentation, and AI-assisted engineering workflows. Applied this approach to ship Custom Events in roughly half the time of a traditional build.</li>
            <li style={{ marginBottom: "6px" }}>Custom Events reached 100 customer organizations and 400M events ingested weekly as of Fall 2025, putting OneSignal in direct competition with larger enterprise engagement platforms for the first time.</li>
            <li style={{ marginBottom: "6px" }}>Developed a co-sell integration strategy with Snowflake, BigQuery, Databricks, Amplitude, HubSpot, Mixpanel, and Segment, contributing to a 20% increase in ARR.</li>
            <li style={{ marginBottom: "6px" }}>Partnered with the CEO and finance to quantify an 11% revenue risk from Google&apos;s Firebase Cloud Messaging (FCM) inactive subscriber removal, co-validating the analysis and co-designing a new Monthly Active User (MAU) pricing model. Shipped in under 10 weeks. Within a year, 40% of enterprise customers had migrated to the new plans.</li>
            <li style={{ marginBottom: "6px" }}>Scoped AI-powered features including intent-led onboarding, laying the groundwork for intelligent, personalized user experiences.</li>
            <li style={{ marginBottom: "6px" }}>Mentored product managers, engineers, and tech leads across multiple cycles, providing guidance on prioritization, strategy, and career growth. Became a force multiplier by delegating ownership and enabling teammates to step into larger roles independently.</li>
          </ul>

          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>Senior Product Manager</h3>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "2px" }}>2021 – 2022</div>
          <div style={{ fontSize: "0.95rem", color: "#555", marginBottom: "6px" }}>LaunchDarkly</div>
          <p style={{ fontStyle: "italic", color: "#444", marginBottom: "10px" }}>Owned core platform and audience integrations for the market-leading feature management platform. Co-led the Users to Contexts initiative, a foundational rearchitecture touching every part of the product.</p>
          <ul style={{ paddingLeft: "20px", margin: "8px 0 0" }}>
            <li style={{ marginBottom: "6px" }}>Launched the company&apos;s first Audience Integration (Amplitude) and laid the foundation for Synced Segment and Big Segment integrations.</li>
            <li style={{ marginBottom: "6px" }}>Co-led the replacement of LaunchDarkly&apos;s &quot;User&quot; concept with a flexible &quot;Contexts&quot; model, enabling targeting of servers, devices, households, and automated systems. Owned the targeting and visibility layer, making the platform meaningfully more credible with sophisticated engineering customers.</li>
          </ul>

          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>Senior Product Manager</h3>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "2px" }}>2019 – 2021</div>
          <div style={{ fontSize: "0.95rem", color: "#555", marginBottom: "6px" }}>Hearsay Systems</div>
          <p style={{ fontStyle: "italic", color: "#444", marginBottom: "10px" }}>Led product for Relate, a compliant communications platform for financial services and Hearsay&apos;s fastest-growing product line. Shipped across the full communication lifecycle: opt-in flows, caller ID, auto-replies, international calling, scheduled messages, voicemail, and desktop VoIP.</p>
          <ul style={{ paddingLeft: "20px", margin: "8px 0 0" }}>
            <li style={{ marginBottom: "6px" }}>Established a multi-year product strategy to centralize agent and advisor activity in the Hearsay platform by unifying social, messaging, voice, and CRM into a single compliant workspace, driving advisor productivity and deepening platform stickiness.</li>
            <li style={{ marginBottom: "6px" }}>Built a full-stack communication suite (messaging, voice, social media, CRM) meeting stringent financial-services compliance requirements across two distinct customer segments: financial advisors and insurance agents.</li>
            <li style={{ marginBottom: "6px" }}>Founded a customer advisory board with Allstate, Fidelity, Wells Fargo, and American Family Insurance that became the primary mechanism for roadmap alignment and a model for stakeholder management across the company.</li>
            <li style={{ marginBottom: "6px" }}>Drove 2x revenue growth for Relate, signed and expanded 5 major enterprise customers, and improved Net Promoter Score (NPS) by 15 points.</li>
            <li style={{ marginBottom: "6px" }}>Mentored aspiring product managers by scoping starter projects and coaching them through early product work, helping develop the next generation of PMs on the team.</li>
          </ul>

          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>Associate Product Manager</h3>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "2px" }}>2018 – 2019</div>
          <div style={{ fontSize: "0.95rem", color: "#555", marginBottom: "6px" }}>Evidation Health</div>
          <p style={{ fontStyle: "italic", color: "#444", marginBottom: "10px" }}>Managed My Achievement, a consumer health app connecting individuals with clinical research studies sponsored by research institutions and pharmaceutical companies.</p>
          <ul style={{ paddingLeft: "20px", margin: "8px 0 0" }}>
            <li style={{ marginBottom: "6px" }}>Led a strategic brand pivot from a rewards app to a trusted healthcare partner during a critical product refresh.</li>
            <li style={{ marginBottom: "6px" }}>Implemented a Content Management System (CMS) and user-targeting system that increased engagement and clinical study participation by 30%.</li>
          </ul>

          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>Technical Program Manager</h3>
          <div style={{ fontSize: "0.9rem", color: "#555", marginBottom: "2px" }}>2016 – 2018</div>
          <div style={{ fontSize: "0.95rem", color: "#555", marginBottom: "6px" }}>Twilio</div>
          <p style={{ fontStyle: "italic", color: "#444", marginBottom: "10px" }}>Joined pre-IPO to own cost reconciliation. Identified a systemic data gap and created a cross-org program to solve it.</p>
          <ul style={{ paddingLeft: "20px", margin: "8px 0 0" }}>
            <li style={{ marginBottom: "6px" }}>Drove the organization to adopt real-time reporting, improving accuracy and speed of month-end cost accounting.</li>
            <li style={{ marginBottom: "6px" }}>Partnered across Finance, Product Engineering, BI, and Data Platform to build financial data pipelines processing 100M+ transactions per day.</li>
            <li style={{ marginBottom: "6px" }}>Delivered a system powering transactional cost optimization, forecasting, and executive reporting.</li>
          </ul>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, borderBottom: "1px solid #ddd", paddingBottom: "6px", marginTop: "32px", marginBottom: "16px" }}>Education</h2>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "24px 0 2px" }}>St. Lawrence University</h3>
          <div style={{ color: "#555", fontSize: "0.95rem" }}>B.S. Biology, Minors in Chemistry and Film Studies</div>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, borderBottom: "1px solid #ddd", paddingBottom: "6px", marginTop: "32px", marginBottom: "16px" }}>Skills</h2>
          <p style={{ lineHeight: 1.7 }}>Product strategy, product roadmap planning, 0-to-1 product development, pricing and monetization, platform architecture, API and SDK design, data integrations, webhooks, AI-driven development, AI tool adoption, prompt engineering, competitive analysis, market research, co-sell partnerships, go-to-market strategy, enterprise sales support, stakeholder management, cross-functional collaboration, customer advisory boards, user research, data analysis, A/B testing, agile development, OKRs, engagement platforms, feature management, financial services, health tech, telecom</p>

        </div>
      </div>
    </>
  );
}
