import { expect, test } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/مقاليد السماوات والأرض/);
  const logo = page.locator('.brand-logo');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', '/logo.png');
  await expect.poll(() =>
    logo.evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBe(768);
  await expect(page.getByText('الشيخ محمد عمر البالبنوري')).toBeVisible();
  await page.getByRole('button', { name: 'فتح الفهرس' }).click();
  await page.getByRole('link', { name: 'أذكار الصباح' }).first().click();
  await expect(page).toHaveURL(/\/section\/morning-adhkar$/);
  await expect(page.getByRole('heading', { name: 'أذكار الصباح' })).toBeVisible();
});

test('opens a section from the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.getByRole('button', { name: 'فتح الفهرس' }).click();
  await page.getByRole('navigation', { name: 'أقسام الكتاب' })
    .getByRole('link', { name: 'آيات الشفاء' })
    .click();

  await expect(page).toHaveURL(/\/section\/healing-verses$/);
  await expect(page.getByRole('heading', { name: 'آيات الشفاء' })).toBeVisible();
});
