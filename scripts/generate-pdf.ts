// Run with: npm run generate-pdf
// Requires Google Chrome installed at the default macOS path.
// Re-run whenever you update src/data/resume-content.ts

import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";
import { resumeBodyHtml, resumeCss } from "../src/data/resume-content";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 40px 24px 60px;
    color: #1a1a1a;
    line-height: 1.5;
    font-size: 14px;
    background: #fff;
  }
  ${resumeCss}
</style>
</head>
<body>${resumeBodyHtml}</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });

  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });

  const outputPath = path.resolve(process.cwd(), "public/amanda-moreland-resume.pdf");
  await page.pdf({
    path: outputPath,
    format: "Letter",
    margin: { top: "0.5in", right: "0.5in", bottom: "0.5in", left: "0.5in" },
    printBackground: true,
    displayHeaderFooter: false,
  });

  await browser.close();
  console.log(`PDF saved to ${outputPath}`);
})();
