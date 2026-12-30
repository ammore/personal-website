import { describe, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { resumeBodyHtml as posthogHtml } from "../data/resume-content-posthog";
import { resumeBodyHtml as quoHtml } from "../data/resume-content-quo";

// Unlisted tailored resumes (/resume-<variant>). Regenerate with:
//   npm run generate-pdf -- <variant>
const VARIANTS = [
  {
    name: "posthog",
    html: posthogHtml,
    pdfPath: resolve(__dirname, "../../public/amanda-moreland-resume-posthog.pdf"),
  },
  {
    name: "quo",
    html: quoHtml,
    pdfPath: resolve(__dirname, "../../public/amanda-moreland-resume-quo.pdf"),
  },
];

async function extractPdfText(path: string): Promise<string> {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(readFileSync(path));
  const doc = await pdfjsLib.getDocument({ data, useSystemFonts: true }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const content = await (await doc.getPage(i)).getTextContent();
    pages.push(content.items.map((item) => ("str" in item ? item.str : "")).join(""));
  }
  return pages.join(" ");
}

const stripAll = (s: string) => s.replace(/[\s\u00A0]+/g, "").toLowerCase();

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&ndash;/g, "–")
    .replace(/&middot;/g, "·")
    .replace(/&amp;/g, "&")
    .replace(/&rarr;/g, "→")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

describe.each(VARIANTS)(
  "Tailored resume PDF ($name) stays in sync with its content file",
  ({ name, html, pdfPath }) => {
    it("every sentence in the HTML appears in the PDF", async () => {
      const pdfText = stripAll(await extractPdfText(pdfPath));
      const missing = plainText(html)
        .split(/(?<=[.!?])\s+/)
        .filter((s) => s.length > 20)
        .filter((s) => !pdfText.includes(stripAll(s.slice(0, 50))));
      if (missing.length > 0) {
        throw new Error(
          `${missing.length} sentence(s) missing in PDF. First: "${missing[0].slice(0, 80)}..."` +
            `\n\nRun "npm run generate-pdf -- ${name}" to regenerate.`
        );
      }
    });
  }
);
