import { BasePage } from './base-page';

export class ValuationPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/used/carvaluation/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/Used Car Valuation/i);
  }
}
