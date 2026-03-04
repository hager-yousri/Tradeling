import { test as base } from '@playwright/test';
import { ProductsPage } from '../pages/products-page';
import {CategorisPage} from "../pages/categories-page";
import { DealsPage } from '../pages/deals-page';

/**
 * Custom Fixtures
 * Extended test fixtures with page objects and common setup
 */
// define new data type
type CustomFixtures = {
  productsPage: ProductsPage;
  categorisPage: CategorisPage;
  dealsPage: DealsPage;
};

/**
 * Extended test with custom fixtures
 */
export const test = base.extend<CustomFixtures>({

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },
  categorisPage: async ({ page }, use) => {
    const categorisPage = new CategorisPage(page);
    await use(categorisPage);
  },
  dealsPage: async ({ page }, use) => {
    const dealsPage = new DealsPage(page);
    await use(dealsPage);
  }
});

export { expect } from '@playwright/test';
