import {
  test as base,
  expect,
} from '@playwright/test';
import { ApiClient } from '../utils/api-client';
import { createTestLogger, type TestLogger } from '../utils/logger';
import { HomePage } from '../pages/home-page';
import { NewCarsPage } from '../pages/new-cars-page';
import { NewsPage } from '../pages/news-page';
import { OnRoadPricePage } from '../pages/on-road-price-page';
import { PrimaryNavigationPage } from '../pages/primary-navigation-page';
import { ReviewsPage } from '../pages/reviews-page';
import { SellCarPage } from '../pages/sell-car-page';
import { UsedCarsPage } from '../pages/used-cars-page';
import { ValuationPage } from '../pages/valuation-page';

interface FrameworkFixtures {
  testLogger: TestLogger;
  homePage: HomePage;
  newCarsPage: NewCarsPage;
  newsPage: NewsPage;
  onRoadPricePage: OnRoadPricePage;
  primaryNavigationPage: PrimaryNavigationPage;
  reviewsPage: ReviewsPage;
  usedCarsPage: UsedCarsPage;
  sellCarPage: SellCarPage;
  valuationPage: ValuationPage;
  apiClient: ApiClient;
}

export const test = base.extend<FrameworkFixtures>({
  testLogger: async ({}, use, testInfo) => {
    const logger = createTestLogger(testInfo);
    logger.info('Test started', {
      title: testInfo.title,
      project: testInfo.project.name,
      retry: testInfo.retry,
    });

    try {
      await use(logger);
    } finally {
      logger.info('Test fixture completed');
    }
  },
  homePage: async ({ page, testLogger }, use) => {
    await use(new HomePage(page, testLogger));
  },
  newCarsPage: async ({ page, testLogger }, use) => {
    await use(new NewCarsPage(page, testLogger));
  },
  newsPage: async ({ page, testLogger }, use) => {
    await use(new NewsPage(page, testLogger));
  },
  onRoadPricePage: async ({ page, testLogger }, use) => {
    await use(new OnRoadPricePage(page, testLogger));
  },
  primaryNavigationPage: async ({ page, testLogger }, use) => {
    await use(new PrimaryNavigationPage(page, testLogger));
  },
  reviewsPage: async ({ page, testLogger }, use) => {
    await use(new ReviewsPage(page, testLogger));
  },
  usedCarsPage: async ({ page, testLogger }, use) => {
    await use(new UsedCarsPage(page, testLogger));
  },
  sellCarPage: async ({ page, testLogger }, use) => {
    await use(new SellCarPage(page, testLogger));
  },
  valuationPage: async ({ page, testLogger }, use) => {
    await use(new ValuationPage(page, testLogger));
  },
  apiClient: async ({ request, testLogger }, use) => {
    const client = new ApiClient(request, testLogger);
    await use(client);
  },
});

test.afterEach(async ({ testLogger }, testInfo) => {
  testLogger.info('Test finished', {
    status: testInfo.status,
    expectedStatus: testInfo.expectedStatus,
    durationMs: testInfo.duration,
  });
  await testLogger.attach(testInfo);
});

export { expect };
