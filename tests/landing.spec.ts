import { expect, test } from "@playwright/test";

test("a phone loads one appropriately sized hero image", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "image" && request.url().includes("hero-")) {
      requests.push(request.url());
    }
  });
  await page.goto("http://localhost:3000/");
  await page
    .locator(".hero-photo")
    .evaluate((img: HTMLImageElement) => img.decode());
  expect(requests).toEqual([
    expect.stringContaining("/images/hero/hero-448.avif"),
  ]);
});

test("navigation and menu work across the target sizes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://localhost:3000/");
  await page.evaluate(() => document.fonts.ready);
  const heading = page.getByRole("heading", { level: 1 });
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1280, 720],
    [1024, 768],
    [768, 1024],
    [844, 390],
    [568, 320],
    [430, 932],
    [390, 844],
    [375, 812],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator("header > .header-actions")).toBeVisible({
      visible: width > 1024,
    });
    const benefits = await page.locator(".benefits").boundingBox();
    expect(Math.round(benefits!.y)).toBe(height);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const lines = await heading.evaluate(
      (el) => el.clientHeight / parseFloat(getComputedStyle(el).lineHeight),
    );
    expect(lines).toBeCloseTo(2, 1);
  }
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.locator("#mobile-links .cart-toggle")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Message us on Facebook" }),
  ).toHaveAttribute("href", /^https:\/\/www\.facebook\.com\//);
  await page
    .locator("#mobile-links")
    .getByText("Menu", { exact: true })
    .click();
  await expect(page).toHaveURL(/\/menu$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const items = page.locator("#gallery h3");
  await expect(items).toHaveCount(8);
  for (const [name, first] of [
    ["Drinks", "Coffee"],
    ["Food", "Sandwich"],
  ]) {
    const button = page.getByRole("button", { name });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(items).toHaveCount(4);
    await expect(items.first()).toHaveText(first);
  }
  await page.getByRole("button", { name: "Pastries" }).click();
  await expect(page.locator("#gallery a")).toHaveText("Message us");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(items).toHaveCount(8);
  await page.locator("footer").getByText("Our Story").click();
  await expect(page).toHaveURL(/\/#our-story$/);
  await page.getByRole("button", { name: "Food" }).click();
  await page.getByRole("button", { name: "Show all" }).click();
  await expect(items).toHaveCount(8);
});

test("header text follows the visible section and ignores hover", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("http://localhost:3000/");
    const nav = page.locator(width === 390 ? "#mobile-links" : ".desktop-nav");
    if (width === 390)
      await page.getByRole("button", { name: "Open navigation" }).click();
    const current = nav.locator("a[aria-current] span");
    const menu = nav.getByRole("link", { name: "Menu", exact: true });
    await menu.hover();
    await expect(menu).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(current).toHaveText("Home");
    for (const [id, label] of [
      ["menu", "Menu"],
      ["our-story", "Our Story"],
      ["visit", "Visit Us"],
      ["home", "Home"],
    ]) {
      await page
        .locator("#" + id)
        .evaluate((section) => section.scrollIntoView());
      await expect(current).toHaveText(label);
      await expect(current).toHaveCSS("background-size", "100% 100%");
    }
    await menu.click();
    await expect(page).toHaveURL(/\/menu$/);
    await expect(current).toHaveText("Menu");
  }
});
