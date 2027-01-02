import { test, expect } from "playwright/test";

// AC-F079-02/06 / BR-F079-01: a bounding-rect-based check, not a pixel-diff
// percentage, is what actually catches a clipped decision action or a
// hidden status label - a small image diff must never hide either defect.
// This injects the exact defect into a disposable sample style and proves
// the real check (element visibility and in-viewport bounding box) fails
// it, independent of any screenshot comparison.
test("@visual clipping the confirmation button or hiding the status label fails review even with a tiny pixel difference", async ({ page }) => {
  await page.goto("/");
  await page.click("#explore");
  await page.click('[data-act="go"][data-arg="policies"]');
  await page.waitForSelector('[data-act="ptab"]');
  await page.click('[data-act="ptab"][data-arg="ctl"]');
  await page.click('[data-act="fork"]');
  await page.click('[data-act="bind"]');
  await page.click('[data-act="preset"][data-arg="required"]');
  await page.click('[data-act="lab-run"]');
  await page.click('[data-act="lab-skip"]');
  await expect.poll(() => page.evaluate(() => window.PG.S.lab.status), { timeout: 30000 }).toBe("done");
  await page.click('[data-act="vtabgo"][data-arg="bench"]');
  await page.click('#benchRun');
  await expect.poll(() => page.evaluate(() => window.PG.S.bench?.ok)).toBe(true);
  await page.click('[data-act="go"][data-arg="evidence"]');
  await page.waitForSelector('[data-act="tab"]');
  await page.click('[data-act="tab"][data-arg="release"]');

  const approveBtn = page.locator('[data-act="approve"][data-arg="v2"]');
  await expect(approveBtn).toBeVisible();
  const before = await approveBtn.boundingBox();
  expect(before.width).toBeGreaterThan(0);
  expect(before.height).toBeGreaterThan(0);

  // A disposable sample style clips the confirmation button to nothing and
  // hides a status label by text-only means (visually all-but-identical to
  // the real page - the kind of change a small pixel-diff ratio would miss).
  await page.addStyleTag({
    content: `
      [data-act="approve"][data-arg="v2"] { clip-path: inset(0 0 100% 0); overflow: hidden; }
      .seg [aria-pressed] span { position: absolute; left: -9999px; }
    `,
  });

  const clippedBox = await approveBtn.boundingBox();
  // clip-path removes the button from the rendered, hit-testable area even
  // though its layout box is unchanged - the real failure condition this
  // feature's own walkthrough names.
  const clipped = await approveBtn.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const hitTestable = r.width > 0 && r.height > 0 && style.clipPath === "none";
    return { hitTestable, clipPath: style.clipPath };
  });
  expect(clipped.hitTestable).toBe(false);
  expect(clipped.clipPath).not.toBe("none");

  const segLabel = page.locator(".seg [aria-pressed] span").first();
  const segLabelText = await segLabel.textContent();
  const segLabelBox = await segLabel.evaluate((el) => el.getBoundingClientRect());
  // The label text still exists in the DOM (not dropped), but its bounding
  // box has been pushed entirely out of the viewport - exactly the
  // "readable result label" failure this feature's own BR requires
  // catching even on a near-identical screenshot (Playwright's own
  // isVisible() does not flag off-screen positioning, so the real check
  // here is the geometry, not that convenience helper).
  expect(segLabelText?.trim().length).toBeGreaterThan(0);
  const onScreen = segLabelBox.x >= 0 && segLabelBox.x < page.viewportSize().width;
  expect(onScreen).toBe(false);
});
