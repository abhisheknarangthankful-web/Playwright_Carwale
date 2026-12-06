import { test } from '../../src/fixtures/test-fixtures';

test.describe('CarWale primary sections @smoke', () => {
  test('New Cars tab opens the new-car catalogue', async ({
    homePage,
    primaryNavigationPage,
    newCarsPage,
  }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await primaryNavigationPage.openNewCars();
    await newCarsPage.expectLoaded();
  });

  test('Used Cars tab opens the used-car catalogue', async ({
    homePage,
    primaryNavigationPage,
    usedCarsPage,
  }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await primaryNavigationPage.openUsedCars();
    await usedCarsPage.expectLoaded();
  });

  test('Reviews & News tab exposes editorial destinations', async ({
    homePage,
    primaryNavigationPage,
  }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await primaryNavigationPage.openReviewsAndNewsMenu();
  });
});
