import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Page } from '@playwright/test';

const screenshotDirectory = resolve(process.cwd(), 'screenshots');

export async function captureScreenshot(page: Page, fileName: string): Promise<string> {
  const safeName = fileName.replace(/[^a-zA-Z0-9_-]/g, '_');
  if (!safeName) {
    throw new Error('Screenshot file name must contain at least one valid character.');
  }

  await mkdir(screenshotDirectory, { recursive: true });
  const filePath = resolve(screenshotDirectory, `${safeName}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}
