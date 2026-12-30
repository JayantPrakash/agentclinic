import { expect, test } from "@playwright/test";

test("the public journey has working destinations and truthful availability", async ({ page, baseURL }) => {
  const errors: string[] = [];
  const externalRequests: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (request.url().startsWith("http") && !request.url().startsWith(`${baseURL}/`)) {
      externalRequests.push(request.url());
    }
  });
  await page.goto("/");
  await expect(page).toHaveTitle("AgentClinic");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /fictional clinic/i);
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute("content", "width=device-width, initial-scale=1");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AgentClinic");
  for (const [label, target] of [["About", "about"], ["Approach", "approach"], ["Availability", "availability"]]) {
    await page.getByRole("navigation").getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${target}$`));
    await expect(page.locator(`#${target}`)).toBeInViewport();
  }
  await page.getByRole("banner").getByRole("link", { name: "AgentClinic", exact: true }).click();
  await expect(page).toHaveURL(/#welcome$/);
  await page.getByRole("link", { name: "Explore the clinic" }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.getByText("Appointment booking is not yet available.")).toBeVisible();
  await expect(page.getByRole("link", { name: /book|sign up|log in|dashboard/i })).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#welcome$/);
  expect(errors).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test("keyboard users can skip navigation and reach the first main action", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Explore the clinic" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#about$/);
});

const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 640, height: 400 },
  { width: 768, height: 1024 },
  { width: 812, height: 375 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
];

for (const viewport of viewports) {
  test(`public content reflows at ${viewport.width}×${viewport.height}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    for (const label of ["About", "Approach", "Availability"]) {
      await expect(page.getByRole("navigation").getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    for (const id of ["welcome", "about", "approach", "availability"]) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeInViewport();
    }
    const overflow = await page.evaluate(() => ({
      content: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(overflow.content).toBeLessThanOrEqual(overflow.viewport);
    await page.screenshot({ path: testInfo.outputPath("public-site.png"), fullPage: true });
  });
}

test("intermediate resizing preserves navigation and content width", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 480, 639, 767, 768, 900, 1100, 1280, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    expect(fits, `Page overflows at ${width}px`).toBe(true);
    await page.getByRole("navigation").getByRole("link", { name: "Availability", exact: true }).click();
    await expect(page.locator("#availability")).toBeInViewport();
  }
});
