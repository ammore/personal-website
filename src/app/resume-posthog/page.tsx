import type { Metadata } from "next";
import Nav from "@/components/Nav";
import TrackedLink from "@/components/TrackedLink";
import { resumeBodyHtml, resumeCss } from "@/data/resume-content-posthog";

// Unlisted page: not linked anywhere, noindex, and disallowed in robots.txt.
export const metadata: Metadata = {
  title: "Amanda Moreland | Resume",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

const pageCss = resumeCss + `
  .resume-body {
    max-width: 800px;
    margin: 0 auto;
    padding: 40px 24px 60px;
  }
  @media print {
    .resume-body { padding: 0; font-size: 12.5px; }
    h2 { margin-top: 16px; }
    .no-print { display: none; }
  }
  @media (max-width: 600px) {
    .resume-body { padding: 24px 16px 40px; }
    h1 { font-size: 1.6rem; }
  }
`;

export default function TailoredResumePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <Nav />
      <div style={{ background: "#fff", minHeight: "100vh", paddingTop: "80px" }}>
        <div className="no-print" style={{ maxWidth: "800px", margin: "0 auto", padding: "16px 24px 0", display: "flex", justifyContent: "flex-end" }}>
          <TrackedLink
            event="resume_downloaded"
            properties={{ resume_variant: "posthog" }}
            href="/amanda-moreland-resume-posthog.pdf"
            download="amanda-moreland-resume.pdf"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.85rem",
              color: "#555",
              border: "1px solid #ddd",
              borderRadius: "999px",
              padding: "6px 14px",
              textDecoration: "none",
            }}
          >
            ↓ Download PDF
          </TrackedLink>
        </div>
        <div
          className="resume-body"
          dangerouslySetInnerHTML={{ __html: resumeBodyHtml }}
        />
      </div>
    </>
  );
}
