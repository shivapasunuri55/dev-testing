import { expect } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

/**
 * FlipkartPage encapsulates interactions with Flipkart home, search results,
 * and recorded product details navigation.
 */
export class FlipkartPage extends BasePage {
    /**
     * Navigate to Flipkart home page.
     * @param url Flipkart home URL (e.g., https://flipkart.com)
     */
    async navigateToHome(url: string): Promise<void> {
        await this.navigateTo(url);
    }

    /**
     * Verify Flipkart home page is loaded.
     * Placeholder verification using URL and basic page title checks.
     */
    async verifyHomePageLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/flipkart\.com/i);
        const title = await this.page.title();
        expect(title.trim().length).toBeGreaterThan(0);
    }

    /**
     * Enter a product query into the Flipkart search textbox.
     * Recorded locator: getByRole('textbox', { name: 'Search for Products, Brands' })
     * @param query Search query text
     */
    async searchForProduct(query: string): Promise<void> {
        await ActionUtils.fill(this.page.getByRole('textbox', { name: 'Search for Products, Brands' }), query, {
            page: this.page
        });
    }

    /**
     * Submit the search by pressing Enter on the page keyboard.
     * Recorded step: await page.keyboard.press('Enter');
     */
    async submitSearchWithEnter(): Promise<void> {
        await ActionUtils.pressPageKeyboard('Enter', { page: this.page });
    }

    /**
     * Click the recorded product link in search results.
     * Recorded locator: getByRole('link', { name: 'Bestseller Apple iPhone 17 (' })
     */
    async openFirstRecordedProduct(): Promise<void> {
        await ActionUtils.click(this.page.getByRole('link', { name: 'Bestseller Apple iPhone 17 (' }), {
            page: this.page
        });
    }

    /**
     * Navigate directly to the recorded product details page URL.
     * @param url Recorded product URL
     */
    async navigateToRecordedProductUrl(url: string): Promise<void> {
        await this.navigateTo(url);
    }

    /**
     * Wait for product details page to be loaded.
     * Placeholder wait strategy; can be enhanced once stable page signals are known.
     */
    async waitForProductDetailsPageLoaded(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Add the current product to cart and verify the correct item is added.
     * Placeholder method to be completed once add-to-cart and cart verification locators are captured.
     * @param expectedName Optional expected product name for verification
     */
    async addToCartAndVerifyItem(expectedName?: string): Promise<void> {
        void expectedName;
        throw new Error(
            'addToCartAndVerifyItem is not implemented yet. Capture add-to-cart and cart verification locators and implement using ActionUtils.'
        );
    }
}
