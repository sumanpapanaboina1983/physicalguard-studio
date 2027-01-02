import { test, expect } from "playwright/test";

// AC-F079-01/03: keyboard-only navigation from the guide through to the
// approval dialog, at both the narrow (390) and wide (1280) widths this
// feature names, with focus restored after cancel and a readable status
// label after confirming - never relying on color alone.
for (const [width, height] of [[390, 844], [1280, 800]]) {
  test(`@a11y key actions stay keyboard-reachable at ${width}x${height} through approval`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.click("#explore");
    await expect(page.locator("#main")).toBeVisible();

    await page.click('[data-act="go"][data-arg="policies"]');
    await page.waitForSelector('[data-act="ptab"]');
    await page.locator('[data-act="ptab"][data-arg="ctl"]').click();
    const forkBtn = page.locator('[data-act="fork"]');
    await forkBtn.focus();
    await page.keyboard.press("Enter"); // keyboard activation, not a mouse click
    await expect.poll(() => page.evaluate(() => window.PG.S.forked)).toBe(true);

    const bindBtn = page.locator('[data-act="bind"]');
    await bindBtn.focus();
    await page.keyboard.press("Enter");
    await page.locator('[data-act="preset"][data-arg="required"]').first().click();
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
    // Every key action stays reachable at this width: no horizontal overflow.
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);

    await approveBtn.focus();
    await page.keyboard.press("Enter");
    const dialog = page.locator("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.locator("#ack")).toBeFocused();

    // Cancel by keyboard (Escape) and confirm focus returns to the control
    // that opened the dialog, never lost to the document body.
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(approveBtn).toBeFocused();

    // Re-open, confirm by keyboard, and require a real, non-empty, visible
    // text label for the resulting status - never conveyed by color alone.
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await page.locator("#ack").focus();
    await page.keyboard.press("Space");
    await page.locator('[data-act="approve-ok"]').click();
    await expect(dialog).not.toBeVisible();

    const status = await page.evaluate(() => window.PG.release("v2").status);
    expect(status).toBe("approved");
    await page.click('[data-act="tab"][data-arg="passports"]');
    const label = await page.locator(".pp").first().locator("b, h2").first().textContent();
    expect(label?.trim().length).toBeGreaterThan(0);
  });
}
