import { BasePage } from './base-page';

export class UsedCarsPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/used/');
  }

  async gotoCity(citySlug: string): Promise<void> {
    if (!/^[a-z0-9-]+$/.test(citySlug)) {
      throw new Error(`Invalid city slug "${citySlug}".`);
    }

    await this.navigateTo(`/used/${citySlug}/`);
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/Find Second Hand Cars/i);
  }

  async expectCityListingsLoaded(cityName: string): Promise<void> {
    const safeCityName = cityName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await this.expectHeading(new RegExp(`Used Cars in ${safeCityName}`, 'i'));
  }
}
