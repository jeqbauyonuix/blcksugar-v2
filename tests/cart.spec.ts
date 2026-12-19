import { expect, test } from "@playwright/test";

test("cart follows the customer from home to menu and through a reload", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("http://localhost:3000/");
  await page.getByLabel("Add Coffee to cart").click();
  await page.getByRole("button", { name: "Increase Coffee quantity" }).click();
  await page.locator(".hero").getByText("Explore menu").click();
  await page.getByRole("button", { name: "Food", exact: true }).click();
  await page.getByLabel("Add Pasta to cart").click();
  await expect(page.locator(".view-cart")).toHaveAccessibleName(
    "View cart, 3 items",
  );
  await page.reload();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.locator("#mobile-links").getByLabel("View cart, 3 items").click();
  const cart = page.getByRole("dialog");
  await cart.getByLabel("Decrease Coffee quantity").click();
  await cart.getByText("Copy order").click();
  await expect(cart.getByText("Order copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "1 × Coffee\n1 × Pasta",
  );
  await cart.getByLabel("Remove Coffee").click();
  await cart.getByLabel("Decrease Pasta quantity").click();
  await expect(cart.getByText("Your cart is empty.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cart).toBeHidden();
  await expect(page.locator(".view-cart")).toHaveCount(0);
});
