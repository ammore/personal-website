import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { resumeBodyHtml } from "../data/resume-content";

async function extractPdfText(path: string): Promise<string> {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(readFileSync(path));
  const doc = await pdfjsLib.getDocument({ data, useSystemFonts: true })
    .promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item: any) => item.str).join(""));
  }
  return pages.join(" ");
}

function stripAll(s: string): string {
  return s.replace(/[\s\u00A0]+/g, "").toLowerCase();
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&middot;/g, "·")
    .replace(/&amp;/g, "&")
    .replace(/&rarr;/g, "→")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const PDF_PATH = resolve(__dirname, "../../public/amanda-moreland-resume.pdf");

describe("Resume PDF stays in sync with resume-content.ts", () => {
  it("PDF contains all section headers and company names", async () => {
    const pdfText = stripAll(await extractPdfText(PDF_PATH));

    const keyPhrases = [
      "Amanda Moreland",
      "Coast App",
      "OneSignal",
      "LaunchDarkly",
      "Hearsay Systems",
      "Evidation Health",
      "Twilio",
      "St. Lawrence University",
      "Personal Projects",
      "Next Size",
      "Kitchen Land",
      "Skills",
    ];

    for (const phrase of keyPhrases) {
      expect(pdfText).toContain(stripAll(phrase));
    }
  });

  it("PDF contains substantive content from each job entry", async () => {
    const pdfText = stripAll(await extractPdfText(PDF_PATH));

    const contentSnippets = [
      "maintenance management platform",
      "marketing engagement platform",
      "Event Streams",
      "audit logs",
      "role-based access controls",
      "Contexts",
      "compliant communications platform",
      "clinical study participation",
      "financial data pipelines",
      "cost reconciliation",
    ];

    for (const snippet of contentSnippets) {
      expect(pdfText).toContain(stripAll(snippet));
    }
  });

  it("every sentence in the HTML appears in the PDF", async () => {
    const pdfText = stripAll(await extractPdfText(PDF_PATH));

    const plainText = stripHtmlTags(resumeBodyHtml);
    const sentences = plainText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20);

    const missing = sentences.filter(
      (s) => !pdfText.includes(stripAll(s.slice(0, 50)))
    );

    if (missing.length > 0) {
      throw new Error(
        `${missing.length} sentence(s) from resume-content.ts missing in PDF. ` +
          `First missing: "${missing[0].slice(0, 80)}..." ` +
          `\n\nRun "npm run generate-pdf" to regenerate the PDF.`
      );
    }
  });
});
