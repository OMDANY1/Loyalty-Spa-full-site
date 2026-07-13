const { chromium } = require("playwright");
const path = require("path");

async function captureExperience() {
  const artifactDir = "C:\\Users\\elwady\\.gemini\\antigravity\\brain\\7cd56248-823e-4ebb-8856-5602d918cedd";
  console.log("Launching browser with viewport 1440x1000...");
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });

  console.log("Navigating to https://loyalty-spa-full-site.vercel.app/ ...");
  await page.goto("https://loyalty-spa-full-site.vercel.app/", { waitUntil: "networkidle" });

  // 01 — Hero immediately after preloader exit
  console.log("Waiting 7.5 seconds for preloader to exit...");
  await page.waitForTimeout(7500);
  await page.screenshot({ path: path.join(artifactDir, "01_hero_initial.png") });
  console.log("Captured 01_hero_initial.png");

  // 02 — Hero after approximately 25% of its scroll interaction
  console.log("Scrolling Hero 25%...");
  await page.evaluate(() => window.scrollTo(0, 250));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "02_hero_scroll25.png") });
  console.log("Captured 02_hero_scroll25.png");

  // 03 — Transition from Hero into Noise to Calm
  console.log("Scrolling to Hero to NoiseToCalm transition...");
  await page.evaluate(() => window.scrollTo(0, 850));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "03_hero_to_noise_transition.png") });
  console.log("Captured 03_hero_to_noise_transition.png");

  // 04 — Middle of Noise to Calm while tension words are visible
  console.log("Scrolling to middle of Noise to Calm...");
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "04_noise_middle.png") });
  console.log("Captured 04_noise_middle.png");

  // 05 — Final calm state: "هنا... كل شيء يهدأ."
  console.log("Scrolling to final calm state...");
  await page.evaluate(() => window.scrollTo(0, 2000));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "05_noise_calm_final.png") });
  console.log("Captured 05_noise_calm_final.png");

  // 06 — Initial State Explorer composition
  console.log("Scrolling to State Explorer...");
  await page.evaluate(() => window.scrollTo(0, 2700));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "06_state_explorer_initial.png") });
  console.log("Captured 06_state_explorer_initial.png");

  // 07 — State Explorer after selecting: "أشعر بالإرهاق"
  console.log("Selecting 'أشعر بالإرهاق'...");
  const optionButton = page.locator('button:has-text("أشعر بالإرهاق"), button:has-text("I feel exhausted")');
  if (await optionButton.count() > 0) {
    await optionButton.first().click();
    await page.waitForTimeout(1000);
  }
  await page.screenshot({ path: path.join(artifactDir, "07_state_explorer_selected.png") });
  console.log("Captured 07_state_explorer_selected.png");

  // Reset selected state by scrolling and refreshing layout if needed
  console.log("Re-evaluating scroll for next transition...");

  // 08 — Transition from State Explorer into Signature Rituals
  await page.evaluate(() => window.scrollTo(0, 3500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "08_state_to_rituals_transition.png") });
  console.log("Captured 08_state_to_rituals_transition.png");

  // 09 — First Signature Ritual
  await page.evaluate(() => window.scrollTo(0, 4200));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "09_ritual_one.png") });
  console.log("Captured 09_ritual_one.png");

  // 10 — Middle Signature Ritual composition
  await page.evaluate(() => window.scrollTo(0, 5800));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "10_ritual_two.png") });
  console.log("Captured 10_ritual_two.png");

  // 11 — Transition into Philosophy / Space experience
  await page.evaluate(() => window.scrollTo(0, 7500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "11_rituals_to_philosophy_transition.png") });
  console.log("Captured 11_rituals_to_philosophy_transition.png");

  // 12 — Interactive Space scene
  await page.evaluate(() => window.scrollTo(0, 8500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "12_interactive_space.png") });
  console.log("Captured 12_interactive_space.png");

  // 13 — Loyalty Journey Bronze state
  await page.evaluate(() => window.scrollTo(0, 9500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "13_loyalty_bronze.png") });
  console.log("Captured 13_loyalty_bronze.png");

  // 14 — Loyalty Journey Gold or Platinum state
  await page.evaluate(() => window.scrollTo(0, 11500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "14_loyalty_platinum.png") });
  console.log("Captured 14_loyalty_platinum.png");

  // 15 — Gift experience and interactive gift card
  await page.evaluate(() => window.scrollTo(0, 13000));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "15_gifting_card.png") });
  console.log("Captured 15_gifting_card.png");

  // 16 — Intimate Stories
  await page.evaluate(() => window.scrollTo(0, 14200));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "16_intimate_stories.png") });
  console.log("Captured 16_intimate_stories.png");

  // 17 — Final Ritual
  await page.evaluate(() => window.scrollTo(0, 15500));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "17_final_ritual.png") });
  console.log("Captured 17_final_ritual.png");

  // Full-page screenshot
  console.log("Capturing full page screenshot...");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, "full_page.png"), fullPage: true });
  console.log("Captured full_page.png");

  await browser.close();
  console.log("Browser closed. Capture complete.");
}

captureExperience().catch(console.error);
