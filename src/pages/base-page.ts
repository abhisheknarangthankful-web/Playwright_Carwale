import { expect, test, type Locator, type Page } from '@playwright/test';
import { captureScreenshot } from '../utils/screenshot-helper';
import { waitForVisible } from '../utils/wait-helpers';
import type { TestLogger } from '../utils/logger';

export abstract class BasePage {
  constructor(
    protected readonly page: Page,
    protected readonly logger: TestLogger,
  ) {}

  async navigateTo(path: string): Promise<void> {
    await this.perform(`Navigate to ${path}`, async () => {
      const response = await this.page.goto(path, { waitUntil: 'domcontentloaded' });
      if (response && response.status() >= 400) {
        throw new Error(`Navigation returned HTTP ${response.status()}.`);
      }
    });
  }

  async click(locator: Locator, description: string): Promise<void> {
    await this.perform(`Click: ${description}`, () => locator.click());
  }

  async fill(locator: Locator, value: string, description: string): Promise<void> {
    await this.perform(`Fill: ${description}`, () => locator.fill(value));
  }

  async type(locator: Locator, value: string, description: string): Promise<void> {
    await this.perform(`Type: ${description}`, () => locator.pressSequentially(value));
  }

  async waitForElement(locator: Locator, description: string, timeout?: number): Promise<void> {
    await this.perform(`Wait for: ${description}`, () => waitForVisible(locator, timeout));
  }

  async getText(locator: Locator, description: string): Promise<string> {
    return this.perform(`Read text: ${description}`, () => locator.innerText());
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async selectDropdown(
    locator: Locator,
    value: string,
    description: string,
  ): Promise<void> {
    await this.perform(`Select ${description}`, async () => {
      const selected = await locator.selectOption(value);
      if (!selected.length) {
        throw new Error(`No option matched "${value}".`);
      }
    });
  }

  async hover(locator: Locator, description: string): Promise<void> {
    await this.perform(`Hover: ${description}`, () => locator.hover());
  }

  async uploadFile(locator: Locator, filePath: string, description: string): Promise<void> {
    await this.perform(`Upload file: ${description}`, () => locator.setInputFiles(filePath));
  }

  async takeScreenshot(fileName: string): Promise<string> {
    return this.perform(`Capture screenshot: ${fileName}`, () =>
      captureScreenshot(this.page, fileName),
    );
  }

  async expectHeading(name: string | RegExp): Promise<void> {
    await this.perform(`Verify page heading: ${String(name)}`, () =>
      expect(this.page.getByRole('heading', { name }).first()).toBeVisible(),
    );
  }

  async expectTitle(name: string | RegExp): Promise<void> {
    await this.perform(`Verify page title: ${String(name)}`, () =>
      expect(this.page).toHaveTitle(name),
    );
  }

  async expectTextVisible(name: string | RegExp): Promise<void> {
    await this.perform(`Verify text is visible: ${String(name)}`, () =>
      expect(this.page.getByText(name, { exact: true }).first()).toBeVisible(),
    );
  }

  protected async perform<T>(description: string, action: () => Promise<T>): Promise<T> {
    return test.step(description, async () => {
      this.logger.info(description);
      try {
        return await action();
      } catch (error) {
        this.logger.error(`${description} failed`, error);
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(`${description} failed: ${detail}`, { cause: error });
      }
    });
  }
}
