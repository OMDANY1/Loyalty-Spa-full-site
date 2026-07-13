const { chromium } = require("playwright");

async function runAudit() {
  console.log("Launching Chromium browser...");
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const consoleLogs = [];
  const pageErrors = [];

  page.on("console", (msg) => {
    const type = msg.type();
    const text = msg.text();
    consoleLogs.push(`[CONSOLE ${type.toUpperCase()}] ${text}`);
  });

  page.on("pageerror", (err) => {
    pageErrors.push(`[PAGE ERROR] ${err.stack || err.message}`);
  });

  console.log("Navigating to https://loyalty-spa-full-site.vercel.app/ ...");
  try {
    await page.goto("https://loyalty-spa-full-site.vercel.app/", {
      waitUntil: "networkidle",
      timeout: 15000
    });
  } catch (e) {
    console.log("Navigation warning/timeout:", e.message);
  }

  console.log("Waiting 8 seconds for preloader sequence...");
  await page.waitForTimeout(8000);

  console.log("\n--- CONSOLE LOGS ---");
  if (consoleLogs.length === 0) {
    console.log("No console logs found.");
  } else {
    consoleLogs.forEach((log) => console.log(log));
  }

  console.log("\n--- PAGE ERRORS ---");
  if (pageErrors.length === 0) {
    console.log("No page errors found.");
  } else {
    pageErrors.forEach((err) => console.error(err));
  }

  // Check if preloader element is still visible in DOM
  const isPreloaderVisible = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll("div"));
    return els.some((el) => el.textContent.includes("خذ نفسًا") && window.getComputedStyle(el).opacity !== "0");
  });
  console.log(`\nIs preloader still visible? ${isPreloaderVisible}`);

  await browser.close();
}

runAudit().catch(console.error);
