import { describe, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { resumeBodyHtml } from "../data/resume-content-ffeib3rg";

// Unlisted tailored resume (/resume-ffeib3rg). Regenerate with:
//   npm run generate-pdf -- ffeib3rg
const PDF_PATH = resolve(__dirname, "../../public/amanda-moreland-resume-ffeib3rg.pdf");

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

const stripAll = (s: string) => s.replace(/[\s ]+/g, "").toLowerCase();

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

describe("Tailored resume PDF (ffeib3rg) stays in sync with its content file", () => {
  it("every sentence in the HTML appears in the PDF", async () => {
    const pdfText = stripAll(await extractPdfText(PDF_PATH));
    const missing = plainText(resumeBodyHtml)
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.length > 20)
      .filter((s) => !pdfText.includes(stripAll(s.slice(0, 50))));
    if (missing.length > 0) {
      throw new Error(
        `${missing.length} sentence(s) missing in PDF. First: "${missing[0].slice(0, 80)}..."` +
          `\n\nRun "npm run generate-pdf -- ffeib3rg" to regenerate.`
      );
    }
  });
});
