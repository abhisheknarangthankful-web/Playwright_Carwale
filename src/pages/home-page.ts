import { expect } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
  private readonly searchInput = this.page.getByPlaceholder(/^Search$/i);

  async goto(): Promise<void> {
    await this.navigateTo('/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/Find Your Right Car/i);
    await this.expectTitle(/CarWale/i);
  }

  async expectSearchAvailable(): Promise<void> {
    await this.perform('Verify car search is available', () =>
      expect(this.searchInput).toBeVisible(),
    );
  }

  async searchForCar(modelName: string): Promise<void> {
    if (!modelName.trim()) {
      throw new Error('A non-empty model name is required for car search.');
    }

    await this.fill(this.searchInput, modelName, 'car search');
  }

  async expectSearchValue(expected: string): Promise<void> {
    await this.perform('Verify car search input value', () =>
      expect(this.searchInput).toHaveValue(expected),
    );
  }
}
