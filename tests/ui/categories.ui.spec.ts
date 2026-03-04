import { test, expect } from '../../fixtures/page-fixtures';
import { WaitUtils } from '../../utils/wait-utils';

test.describe('Categories Page Tests', () => {
    test.beforeEach(async ({ page }) => {
    // Navigate to the website using baseURL from config
    await page.goto('/');
    await WaitUtils.waitForPageLoad(page); // Ensure the page is fully loaded before proceeding
  });
  
  test('Verify that search result by BAMBULAB Brand is correct', async ({ categorisPage }) => {
    
    // Step 1: Click on categories list menu
    await categorisPage.clickCategoriesList();
    
    // Step 2: Click on Computers & Office Supplies category
    await categorisPage.clickComputersAndOfficeSupplyCategory();
    
    // Step 3: Click on Printers & Ink subcategory
    await categorisPage.clickPrintersSubCategory();
    
    // Step 4: Check the Bambula brand checkbox
    await categorisPage.checkBambulaBrandCheckbox();
    
    // Get and verify the results label text (5th element)
    const resultsText = await categorisPage.getResultsLabelText();
    const actualCount = await categorisPage.getActualSearchResultCount();
    
    // Extract the expected count from results text (e.g., "1-16 of 50 results" -> 50)
    const expectedCountMatch = resultsText.match(/of (\d+)/);
    const expectedCount = parseInt(expectedCountMatch![1]);
    
    // Assert that the actual count matches the expected count
    expect(actualCount).toBe(expectedCount);
 
  });
  
});
