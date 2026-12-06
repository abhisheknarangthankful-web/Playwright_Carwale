import { BasePage } from './base-page';

export class NewCarsPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/new-cars/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/^New Cars$/i);
  }
}
