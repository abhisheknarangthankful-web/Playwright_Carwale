import { test } from '../../src/fixtures/test-fixtures';
import { readJsonData } from '../../src/utils/json-data';

interface CarWaleTestData {
  vehicle: {
    makeSlug: string;
    modelSlug: string;
    displayName: string;
  };
  city: {
    slug: string;
    name: string;
  };
}

const testData = readJsonData<CarWaleTestData>('carwale.json');

test.describe('CarWale buying and pricing journeys @smoke', () => {
  test('on-road price page loads for a selected model and city', async ({ onRoadPricePage }) => {
    await onRoadPricePage.gotoForModelAndCity(
      testData.vehicle.makeSlug,
      testData.vehicle.modelSlug,
      testData.city.slug,
    );
    await onRoadPricePage.expectLoaded(testData.vehicle.displayName, testData.city.name);
  });

  test('used-car listings load for a selected city', async ({ usedCarsPage }) => {
    await usedCarsPage.gotoCity(testData.city.slug);
    await usedCarsPage.expectCityListingsLoaded(testData.city.name);
  });
});
