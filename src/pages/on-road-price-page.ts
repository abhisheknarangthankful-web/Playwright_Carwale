import { BasePage } from './base-page';

export class OnRoadPricePage extends BasePage {
  async gotoForModelAndCity(
    makeSlug: string,
    modelSlug: string,
    citySlug: string,
  ): Promise<void> {
    const pathSegments = [makeSlug, modelSlug, citySlug];
    if (pathSegments.some((segment) => !/^[a-z0-9-]+$/.test(segment))) {
      throw new Error('Make, model, and city must be valid lowercase URL slugs.');
    }

    await this.navigateTo(`/${makeSlug}-cars/${modelSlug}/price-in-${citySlug}/`);
  }

  async expectLoaded(modelName: string, cityName: string): Promise<void> {
    const safeModelName = modelName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const safeCityName = cityName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await this.expectHeading(new RegExp(`${safeModelName} Price in ${safeCityName}`, 'i'));
    await this.expectTitle(
      new RegExp(`${safeModelName} On Road Price ${safeCityName}.*CarWale`, 'i'),
    );
  }
}
