import { BasePage } from './base-page';

export class PrimaryNavigationPage extends BasePage {
  private readonly newCarsLink = this.page.getByRole('link', { name: /Explore New Cars/i });
  private readonly usedCarsTab = this.page.getByText('USED CARS', { exact: true });
  private readonly exploreUsedCarsOption = this.page.getByText('Explore Used Cars', {
    exact: true,
  });
  private readonly reviewsAndNewsTab = this.page.getByText('REVIEWS & NEWS', { exact: true });
  private readonly expertReviewsOption = this.page.getByRole('link', { name: 'Expert Reviews' });

  async openNewCars(): Promise<void> {
    await this.waitForInteractivePage();
    await this.click(this.newCarsLink, 'Explore New Cars link');
  }

  async openUsedCars(): Promise<void> {
    await this.waitForInteractivePage();
    await this.click(this.usedCarsTab, 'Used Cars navigation tab');
    await this.waitForElement(this.exploreUsedCarsOption, 'Explore Used Cars menu option');
    await this.click(this.exploreUsedCarsOption, 'Explore Used Cars menu option');
  }

  async openReviewsAndNewsMenu(): Promise<void> {
    await this.waitForInteractivePage();
    await this.click(this.reviewsAndNewsTab, 'Reviews & News navigation tab');
    await this.waitForElement(this.expertReviewsOption, 'Expert Reviews menu option');
    await this.expectTextVisible('News');
    await this.expectTextVisible('User Reviews');
    await this.expectTextVisible('Special Reports');
  }

  private async waitForInteractivePage(): Promise<void> {
    await this.perform('Wait for page network activity to settle', () =>
      this.page.waitForLoadState('networkidle', { timeout: 15_000 }),
    );
  }
}
