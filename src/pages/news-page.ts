import { BasePage } from './base-page';

export class NewsPage extends BasePage {
  async goto(): Promise<void> {
    await this.navigateTo('/news/');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading(/Car News/i);
    await this.expectTitle(/Car News.*CarWale/i);
  }
}
