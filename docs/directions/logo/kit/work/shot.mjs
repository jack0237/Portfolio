import { createRequire } from "module";
const require = createRequire("/home/jason/Documents/GitHub/relanceo/package.json");
const { chromium } = require("playwright-core");
const [,, url, out, sel] = process.argv;
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
await p.goto(url); await p.waitForTimeout(500);
if (sel) {
  const h = p.locator("h2", { hasText: sel }).first();
  const sec = h.locator("xpath=..");
  await sec.screenshot({ path: out });
} else await p.screenshot({ path: out, fullPage: true });
await b.close();
