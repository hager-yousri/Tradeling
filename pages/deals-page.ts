import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

/**
 * Products Page Object
 * Page object for automationexercise.com products page
 */

export class DealsPage extends BasePage {
  protected readonly pageUrl = '/';

  // Locators
  private readonly todayDealLink: Locator;
  private readonly seeMoreDepartmentsLink: Locator;
  private readonly softwareDepartmentRadioButton: Locator;
  private readonly filterLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.todayDealLink = page.getByRole('link', { name: "Today's Deals" });
    this.seeMoreDepartmentsLink = page.locator('a').filter({ hasText: 'See more' }).first()
    this.softwareDepartmentRadioButton = page.getByLabel('Software')
    this.filterLabel = page.locator('span.Pill-module__selectedWrapper_xArBKur6GmXXlDuxZlVY')
  }

  /**
   * Click on Today's Deals link
   */
  async clickTodayDealLink(): Promise<void> {
    await this.todayDealLink.click();
  }

  /**
   * Click on See More Departments link
   */
  async clickSeeMoreDepartmentsLink(): Promise<void> {
    await this.seeMoreDepartmentsLink.click();
  }

  /**
   * Click on Software department radio button
   */
  async clickSoftwareDepartmentRadioButton(): Promise<void> {
    await this.softwareDepartmentRadioButton.click();
  }

  /**
   * Get the filter label text
   */
  async getFilterLabelText(): Promise<string> {
    return await this.filterLabel.textContent() || '';
  }
  
}