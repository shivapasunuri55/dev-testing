import { Page, BrowserContext, Browser, Locator } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

export class SearchResultsPage extends BasePage {
    constructor(page: Page, context?: BrowserContext, browser?: Browser) {
        super(page, context, browser);
    }

    /**
     * Wait until search results are loaded.
     */
    async waitForResultsLoaded(): Promise<void> {
        this.logStep('Wait for search results to load');

        const resultsContainer = this.page.locator('div.s-main-slot');
        await resultsContainer.waitFor({ state: 'visible', timeout: 30000 });

        // Ensure at least one result item is present
        await this.page.locator('[data-component-type="s-search-result"]').first().waitFor({ state: 'visible', timeout: 30000 });
    }

    /**
     * Recorded path: open the specific recorded product from results.
     * Covers recorded step 4.
     */
    async openRecordedProductFromResults(): Promise<void> {
        this.logStep('Open recorded product from search results');

        // Recorded Playwright step (page. -> this.page.)
        await this.page
            .getByRole('link', {
                name: 'Logitech M185 Wireless Mouse, 2.4GHz with USB Mini Receiver, 12-Month Battery Life, 1000 DPI Optical Tracking, Ambidextrous PC/Mac/Laptop - Swift Grey',
                exact: true,
            })
            .click();
    }

    /**
     * Requirement path: open the first non-sponsored product from results.
     * Uses ActionUtils.clickAndNavigate to avoid redundant waits.
     */
    async openFirstNonSponsoredProduct(): Promise<void> {
        this.logStep('Open first non-sponsored product from search results');
        await this.waitForResultsLoaded();

        const searchResults = this.page.locator('[data-component-type="s-search-result"]');
        const resultsCount = await searchResults.count();

        for (let i = 0; i < resultsCount; i++) {
            const result = searchResults.nth(i);

            // Sponsored results typically contain a "Sponsored" label.
            const sponsoredLabel = result.getByText('Sponsored', { exact: true });
            const isSponsored = await sponsoredLabel.count().then(async (c) => (c > 0 ? await sponsoredLabel.first().isVisible().catch(() => false) : false));
            if (isSponsored) continue;

            // Prefer the main product title link within the result.
            const productLink = result.locator('h2 a');
            if ((await productLink.count()) === 0) continue;

            await ActionUtils.clickAndNavigate(productLink.first(), { page: this.page });
            return;
        }

        throw new Error('No non-sponsored product found in search results');
    }

    /**
     * Optional helper for tests/debugging.
     */
    getResultsContainer(): Locator {
        return this.page.locator('div.s-main-slot');
    }
}
