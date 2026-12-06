import { BasePage } from './base-page';

export class SellCarPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/used/sell-car/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/Sell Car Online/i);
  }
}
