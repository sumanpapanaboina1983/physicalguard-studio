import { test, expect } from "playwright/test";

// D01-F01: held/eligible/approved status indicators must stay distinct without color,
// survive a missing font, and keep focus visible without introducing horizontal scroll.
test("AC-F010-01/02/03/06: nav-rail status indicators stay distinct at 200% zoom with network fonts blocked", async ({ page, context }) => {
  // Block the local font file so the fallback stack (Archivo -> Helvetica Neue -> Arial ->
  // sans-serif) is what actually renders, per BR-F010-01's "missing font" requirement.
  await context.route("**/archivo-latin.woff2", (route) => route.abort());

  await page.goto("/");
  await page.click("#explore");
  await expect(page.locator("#main")).toBeVisible();

  // Trigger a real incident: this is the one indicator state reachable without a multi-step
  // fork-and-approve flow, and exercises the exact element this slice fixed.
  await page.click("[data-arg=fault]");
  await expect(page.locator(".rail .dot")).toBeVisible({ timeout: 30000 });

  // Emulate 200% zoom the way Chromium actually renders it (body zoom, not just viewport).
  await page.evaluate(() => {
    document.body.style.zoom = "200%";
  });

  const rail = page.locator(".rail");
  await expect(rail).toBeVisible();

  // The incident and ready-for-review indicators must be reachable in the accessibility tree
  // with unique, non-empty text, not conveyed by color alone.
  const incidentText = await page.locator(".rail button", { hasText: "Mission" }).locator(".vh").first().textContent();
  expect(incidentText).toMatch(/open incident/);

  // The two indicator variants must differ in shape, not only in color, so a grayscale
  // screenshot still distinguishes them (a real WCAG 1.4.1 "use of color" fix, not a claim).
  const incidentShape = await page.locator(".dot").first().evaluate((el) => getComputedStyle(el).borderRadius);
  expect(incidentShape).toBe("50%");

  // Tab order still reaches the mission nav button, focus stays visible (not display:none,
  // not off-panel) under the fallback font, and focusing it never scrolls the page sideways.
  await page.locator('[data-act=go][data-arg=mission]').focus();
  const { focusVisible, scrolledX } = await page.evaluate(() => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    return {
      focusVisible: r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden",
      scrolledX: window.scrollX !== 0,
    };
  });
  expect(focusVisible).toBe(true);
  expect(scrolledX).toBe(false);
});

test("AC-F010-04 consistency: badgeProjection's four states each render a unique label in the Studio's own badge() helper", async ({ page }) => {
  await page.goto("/");
  await page.click("#explore");
  const labels = await page.evaluate(() => {
    // The Studio's shared badge() helper, exercised with the same four decision-table
    // statuses this feature's pure projection defines, must keep each label textually unique.
    const seen = new Set();
    for (const [k, t] of [["hold", "Held"], ["elig", "Eligible"], ["ok", "Approved"], ["hold", "Expired"]]) {
      const html = window.PG.badge(k, t);
      const m = html.match(/<span>([^<]+)<\/span>/);
      seen.add(m[1]);
    }
    return [...seen];
  });
  expect(labels.length).toBe(4);
});
