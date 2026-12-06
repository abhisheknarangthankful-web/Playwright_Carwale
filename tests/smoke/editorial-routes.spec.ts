import { test } from '../../src/fixtures/test-fixtures';

test.describe('CarWale editorial destinations @smoke', () => {
  test('News page is reachable', async ({ newsPage }) => {
    await newsPage.goto();
    await newsPage.expectLoaded();
  });

  test('User Reviews page is reachable', async ({ reviewsPage }) => {
    await reviewsPage.goto();
    await reviewsPage.expectLoaded();
  });
});
