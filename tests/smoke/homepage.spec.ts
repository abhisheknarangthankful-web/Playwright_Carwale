import { test } from '../../src/fixtures/test-fixtures';
import { readJsonData } from '../../src/utils/json-data';

interface CarWaleTestData {
  search: {
    sampleModel: string;
  };
}

const testData = readJsonData<CarWaleTestData>('carwale.json');

test.describe('CarWale homepage @smoke', () => {
  test('loads the homepage and exposes car search', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await homePage.expectSearchAvailable();
  });

  test('accepts a model name in car search', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await homePage.searchForCar(testData.search.sampleModel);
    await homePage.expectSearchValue(testData.search.sampleModel);
  });
});
