import { test } from '../../src/fixtures/test-fixtures';

test.describe('CarWale public routes @smoke', () => {
  test('sell car journey entry is reachable', async ({ sellCarPage }) => {
    await sellCarPage.goto();
    await sellCarPage.expectLoaded();
  });

  test('used car valuation entry is reachable', async ({ valuationPage }) => {
    await valuationPage.goto();
    await valuationPage.expectLoaded();
  });
});
