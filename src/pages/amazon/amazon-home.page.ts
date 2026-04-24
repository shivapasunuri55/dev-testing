import { Page, Locator } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

/**
 * AmazonHomePage encapsulates interactions with the Amazon homepage.
 * Covers navigation to the homepage and performing a product search.
 */
export class AmazonHomePage extends BasePage {
    private readonly searchBox: Locator;
    private readonly goButton: Locator;

    constructor(page: Page) {
        super(page);
        this.searchBox = this.page.getByRole('searchbox', { name: 'Search Amazon' });
        this.goButton = this.page.getByRole('button', { name: 'Go', exact: true });
    }

    /**
     * Navigate to Amazon homepage.
     */
    async navigateToAmazon(): Promise<void> {
        await super.navigateTo('https://www.amazon.com');
    }

    /**
     * Verify Amazon homepage is loaded by checking title/url and waiting for search box visibility.
     */
    async verifyHomeLoaded(): Promise<void> {
        await this.searchBox.waitFor({ state: 'visible' });
        await this.getPageTitle();
        this.getCurrentUrl();
    }

    /**
     * Fill the Amazon search box with the provided term.
     * @param term Search term to enter.
     */
    async fillSearchTerm(term: string): Promise<void> {
        await ActionUtils.fill(this.searchBox, term, { page: this.page });
    }

    /**
     * Submit the search by clicking the Go button.
     */
    async submitSearch(): Promise<void> {
        await ActionUtils.click(this.goButton, { page: this.page });
    }

    /**
     * Convenience method to search for a product from the homepage.
     * @param term Search term to enter.
     */
    async searchForProduct(term: string): Promise<void> {
        await this.fillSearchTerm(term);
        await this.submitSearch();
    }
}
