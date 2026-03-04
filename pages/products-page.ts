import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

/**
 * Products Page Object
 * Page object for automationexercise.com products page
 */

export class ProductsPage extends BasePage {
  protected readonly pageUrl = '/products';

  // Locators
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly productCards: Locator;
  private readonly productNames: Locator;
  private readonly productsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.single-products');
    this.productNames = page.locator('.productinfo p');
    this.productsLink = page.getByRole('link', { name: 'Products' });
  }

  /**
   * Navigate to products page by clicking the link
   */
  async navigateToProducts(): Promise<void> {
    await this.productsLink.click();
  }

  /**
   * Search for a product
   */
  async searchProduct(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
    await this.searchButton.click();
  }

  /**
   * Get all product names from search results
   */
  async getAllProductNames(): Promise<string[]> {
    await this.productCards.first().waitFor();
    const count = await this.productNames.count();
    const names: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const name = await this.productNames.nth(i).textContent();
      if (name) {
        names.push(name.trim());
      }
    }
    
    return names;
  }

  /**
   * Verify all products contain search term
   */
  async verifyAllProductsContain(searchTerm: string): Promise<boolean> {
    const productNames = await this.getAllProductNames();
    
    return productNames.every(name => 
      name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  /**
   * Get products count
   */
  async getProductsCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Check if search input is visible
   */
  async isSearchInputVisible(): Promise<boolean> {
    return await this.searchInput.isVisible();
  }

  /**
   * Check if search button is visible
   */
  async isSearchButtonVisible(): Promise<boolean> {
    return await this.searchButton.isVisible();
  }

  /**
   * Get search input locator (for assertions)
   */
  getSearchInputLocator(): Locator {
    return this.searchInput;
  }

  /**
   * Get search button locator (for assertions)
   */
  getSearchButtonLocator(): Locator {
    return this.searchButton;
  }
}
