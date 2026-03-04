import { test, expect } from '../../fixtures/page-fixtures';

test.describe('Deals Page Tests', () => {
    test.beforeEach(async ({ page }) => {
    // Navigate to the website using baseURL from config
    await page.goto('/');
  });
  
  test('Verify that the user can filter by software department in today deals', async ({ dealsPage }) => {
    // Step 1: Click on Today's Deals link
    await dealsPage.clickTodayDealLink();
    
    // Step 2: Click on See More Departments link
    await dealsPage.clickSeeMoreDepartmentsLink();
    
    // Step 3: Click on Software department radio button
    await dealsPage.clickSoftwareDepartmentRadioButton();
    
    // Step 4: Get the filter label text
    const filterText = await dealsPage.getFilterLabelText();
    
    // Assert that the filter label text is "Software" (case insensitive)
    expect(filterText.toLowerCase()).toBe('software');
  });
  
});