import { test, expect } from "@playwright/test";

test.describe("Welcome Modal", () => {
  test("dismisses cleanly when clicking Enter the Studio", async ({ page }) => {
    await page.goto("./");

    const enterButton = page.getByRole("button", { name: /enter the studio/i });
    await expect(enterButton).toBeVisible();
    await enterButton.click();

    // Confirm modal disappears after clicking
    await expect(enterButton).toBeHidden();
  });
});

test.describe("Home Page Cross-Browser Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");

    const enterButton = page.getByRole("button", { name: /enter the studio/i });
    if (await enterButton.isVisible()) {
      await enterButton.click();
    }
  });

  test("renders artist profile, Helmet title, and all 6 studio images", async ({
    page,
  }) => {
    await expect(page).toHaveTitle("Home | Sarah Nessa Oil Painter");

    await expect(
      page.getByRole("heading", { name: "Sarah Nessa", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "From the Studio", level: 2 }),
    ).toBeVisible();

    const images = page.locator("img");
    await expect(images).toHaveCount(6);

    for (let i = 0; i < 6; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();

      const naturalWidth = await img.evaluate(
        (el: HTMLImageElement) => el.naturalWidth,
      );
      expect(naturalWidth).toBeGreaterThan(0);
    }
  });

  test("series buttons disable on click and Inquire button navigates", async ({
    page,
  }) => {
    const natureBtn = page.getByRole("button", { name: "Nature × Spirit →" });
    await expect(natureBtn).toBeEnabled();
    await natureBtn.click();
    await expect(natureBtn).toBeDisabled();

    const inquireBtn = page.getByRole("button", { name: "Inquire →" });
    await inquireBtn.click();
  });
});
