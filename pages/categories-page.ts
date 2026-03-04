import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

/**
 * Products Page Object
 * Page object for automationexercise.com products page
 */

export class CategorisPage extends BasePage {
  protected readonly pageUrl = '/products';

  // Locators
  private readonly categoriesList: Locator;
  private readonly computersAndOfficeSupplyCategory: Locator;
  private readonly printersSubCategory: Locator;
  private readonly bambulaBrandCheckbox: Locator;
  private readonly resultsLabel: Locator;
  private readonly actualSearchResultNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.categoriesList = page.locator('#nav-hamburger-menu');
    this.computersAndOfficeSupplyCategory = page.getByRole('button', { name: /Computers & Office Supplies/i });
    this.printersSubCategory = page.getByRole('link', { name: /Printers & Ink/i })
    this.bambulaBrandCheckbox = page.locator('#apb-browse-refinements-checkbox_12')
    this.resultsLabel = page.locator('h2.a-size-base')
    this.actualSearchResultNumber = page.locator('div[role="listitem"]');
  }

  /**
   * Click on the categories list menu
   */
  async clickCategoriesList(): Promise<void> {
    // await this.page.waitForTimeout(40000); // Wait for 2 seconds to ensure the page is fully loaded
    await this.categoriesList.click();
  }

  /**
   * Click on Computers & Office Supplies category
   */
  async clickComputersAndOfficeSupplyCategory(): Promise<void> {
    await this.computersAndOfficeSupplyCategory.click();
  }

  /**
   * Click on Printers & Ink subcategory
   */
  async clickPrintersSubCategory(): Promise<void> {
    await this.printersSubCategory.click();
  }

  /**
   * Check the Bambula brand checkbox
   */
  async checkBambulaBrandCheckbox(): Promise<void> {
    await this.bambulaBrandCheckbox.check();
  }

  /**
   * Get the results label text
   */
  async getResultsLabelText(): Promise<string> {
    return await this.resultsLabel.textContent() || '';
  }

  /**
   * Get the count of actual search result items
   */
  async getActualSearchResultCount(): Promise<number> {
    return await this.actualSearchResultNumber.count();
  }
 
}
