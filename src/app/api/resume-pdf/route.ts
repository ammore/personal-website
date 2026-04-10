import { NextResponse } from "next/server";
import { resumeBodyHtml, resumeCss } from "@/data/resume-content";

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  ${resumeCss}
</style>
</head>
<body>${resumeBodyHtml}</body>
</html>`;

export async function GET() {
  try {
    const chromium = (await import("@sparticuz/chromium-min")).default;
    const puppeteer = (await import("puppeteer-core")).default;

    const browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath(
        "https://github.com/Sparticuz/chromium/releases/download/v131.0.1/chromium-v131.0.1-pack.tar"
      ),
      headless: true,
    });

    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: "networkidle0" });

    const pdf = await page.pdf({
      format: "Letter",
      margin: { top: "0.5in", right: "0.5in", bottom: "0.5in", left: "0.5in" },
      printBackground: true,
      displayHeaderFooter: false,
    });

    await browser.close();

    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="amanda-moreland-resume.pdf"',
      },
    });
  } catch (err) {
    console.error("PDF generation failed:", err);
    return new NextResponse("PDF generation failed", { status: 500 });
  }
}
