import { BasePage } from './base-page';

export class ReviewsPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/reviews/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectTitle(/User ratings.*User reviews.*CarWale/i);
  }
}
