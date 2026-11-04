import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "fs";
import { resolve, join, relative } from "path";
import { resumeBodyHtml } from "../data/resume-content";
import { contact, mailtoHref } from "../data/contact";

const ROOT = resolve(__dirname, "../..");
const PDF_PATH = resolve(ROOT, "public/amanda-moreland-resume.pdf");
const CONTACT_FILE = "src/data/contact.ts";

// Links the resume header must contain, in this exact form.
const REQUIRED_RESUME_LINKS = [
  mailtoHref,
  contact.linkedin.url,
  contact.website.url,
];

function hrefsIn(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
}

async function pdfLinks(path: string): Promise<string[]> {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(readFileSync(path));
  const doc = await pdfjsLib.getDocument({ data, useSystemFonts: true })
    .promise;
  const links: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    for (const a of await page.getAnnotations()) {
      const url = a.url ?? a.unsafeUrl;
      if (a.subtype === "Link" && url) links.push(url);
    }
  }
  return links;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(tsx?|jsx?|mjs|md|mdx)$/.test(name) ? [full] : [];
  });
}

// Strip a URL down to host+path so "https://x.com/a/" and "x.com/a" compare equal.
const normalize = (u: string) =>
  u.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

describe("Resume links", () => {
  it("resume header links point to the canonical contact URLs", () => {
    const hrefs = hrefsIn(resumeBodyHtml);
    for (const link of REQUIRED_RESUME_LINKS) {
      expect(hrefs).toContain(link);
    }
  });

  it("the PDF has exactly the same links as the resume page", async () => {
    const inPdf = (await pdfLinks(PDF_PATH)).map(normalize).sort();
    const inHtml = hrefsIn(resumeBodyHtml).map(normalize).sort();
    if (JSON.stringify(inPdf) !== JSON.stringify(inHtml)) {
      throw new Error(
        `PDF links don't match resume-content.ts.\n` +
          `  PDF:  ${inPdf.join(", ")}\n  HTML: ${inHtml.join(", ")}\n\n` +
          `Run "npm run generate-pdf" to regenerate the PDF.`
      );
    }
  });
});

describe("No hard-coded contact links outside src/data/contact.ts", () => {
  // Anything matching these is a profile/contact link and must come from contact.ts.
  const patterns = [
    /linkedin\.com\/in\//i,
    /github\.com\/[a-z0-9-]+/i,
    /calendly\.com\//i,
    /mailto:/i,
    new RegExp(contact.email.replace(/[.]/g, "\\."), "i"),
    new RegExp(contact.phone, "i"),
  ];

  const files = [...sourceFiles(join(ROOT, "src")), ...sourceFiles(join(ROOT, "scripts"))]
    .filter((f) => relative(ROOT, f) !== CONTACT_FILE)
    .filter((f) => !f.includes("__tests__"));

  it.each(files.map((f) => [relative(ROOT, f), f]))("%s", (_rel, file) => {
    const lines = readFileSync(file, "utf8").split("\n");
    const offenders = lines
      .map((line, i) => ({ line, n: i + 1 }))
      .filter(({ line }) => patterns.some((p) => p.test(line)));
    if (offenders.length > 0) {
      throw new Error(
        offenders.map(({ n, line }) => `  line ${n}: ${line.trim()}`).join("\n") +
          `\n\nUse the values from ${CONTACT_FILE} instead of hard-coding them.`
      );
    }
  });
});
