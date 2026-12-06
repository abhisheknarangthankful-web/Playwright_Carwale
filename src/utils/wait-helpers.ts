import type { Locator, Page } from '@playwright/test';

export async function waitForVisible(locator: Locator, timeout = 10_000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
}

export async function waitForUrl(
  page: Page,
  expected: string | RegExp,
  timeout = 10_000,
): Promise<void> {
  await page.waitForURL(expected, { timeout });
}
