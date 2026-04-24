import { Page, BrowserContext, Browser, Locator } from '@playwright/test';
import { ENV } from '@config/env';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

export class ProductDetailsPage extends BasePage {
    constructor(page: Page, context?: BrowserContext, browser?: Browser) {
        super(page, context, browser);
    }

    // ==================== LOCATORS ====================

    private productTitle(): Locator {
        return this.page.locator('#productTitle');
    }

    private addToCartButton(): Locator {
        // Provided primary selector (do not change)
        return this.page.getByRole('button', { name: 'Add to cart', exact: true });
    }

    private cartCountBadge(): Locator {
        return this.page.locator('#nav-cart-count');
    }

    // ==================== PAGE ACTIONS ====================

    /**
     * Wait for PDP to be ready for interactions.
     */
    async waitForLoaded(): Promise<void> {
        this.logStep('Wait for Product Details Page to load');

        await this.page.waitForLoadState('domcontentloaded');

        // Title is the most stable PDP identifier.
        await this.productTitle().waitFor({
            state: 'visible',
            timeout: parseInt(ENV.TIMEOUTS.DEFAULT),
        });

        // ATC can be below the fold; ensure it is attached/visible when possible.
        await this.addToCartButton().scrollIntoViewIfNeeded();
        await this.addToCartButton().waitFor({
            state: 'visible',
            timeout: parseInt(ENV.TIMEOUTS.DEFAULT),
        });
    }

    /**
     * Click 'Add to cart' on PDP.
     * Covers test step: 5
     */
    async addToCart(): Promise<void> {
        this.logStep("Click 'Add to cart' on Product Details Page");

        await this.waitForLoaded();

        // Recorded Playwright step basis:
        // await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
        await ActionUtils.click(this.addToCartButton(), {
            page: this.page,
            timeout: parseInt(ENV.TIMEOUTS.DEFAULT),
        });

        await this.handleOptionalProtectionPlanInterruption();
        await this.handleOptionalSideSheetInterruption();

        // Best-effort signal that cart was updated.
        await this.waitForCartCountToBeNonZero();
    }

    /**
     * Get PDP product title for later cart verification.
     */
    async getProductTitle(): Promise<string> {
        await this.productTitle().waitFor({
            state: 'visible',
            timeout: parseInt(ENV.TIMEOUTS.DEFAULT),
        });
        const title = (await this.productTitle().innerText()).trim();
        this.logger.info(`PDP product title: ${title}`);
        return title;
    }

    // ==================== OPTIONAL / RESILIENT HANDLING ====================

    /**
     * Amazon sometimes shows a protection plan / warranty interstitial after ATC.
     * This method is best-effort and will not fail the test if not present.
     */
    private async handleOptionalProtectionPlanInterruption(): Promise<void> {
        const timeout = 2000;

        // Common patterns: "No Thanks" / "Skip" buttons.
        const noThanks = this.page.getByRole('button', { name: 'No Thanks' });
        const skip = this.page.getByRole('button', { name: 'Skip' });

        try {
            if (await noThanks.isVisible({ timeout })) {
                this.logger.info('Protection plan prompt detected - clicking No Thanks');
                await ActionUtils.click(noThanks, { page: this.page, timeout });
                return;
            }
        } catch {
            // ignore
        }

        try {
            if (await skip.isVisible({ timeout })) {
                this.logger.info('Protection plan prompt detected - clicking Skip');
                await ActionUtils.click(skip, { page: this.page, timeout });
            }
        } catch {
            // ignore
        }
    }

    /**
     * Amazon may open a side sheet after ATC; this method attempts to close it.
     * Best-effort only.
     */
    private async handleOptionalSideSheetInterruption(): Promise<void> {
        const timeout = 2000;

        // Common close button patterns for side sheets.
        const closeButton = this.page.getByRole('button', { name: 'Close' });
        const dismissButton = this.page.getByRole('button', { name: 'Dismiss' });

        try {
            if (await closeButton.isVisible({ timeout })) {
                this.logger.info('Side sheet detected - clicking Close');
                await ActionUtils.click(closeButton, { page: this.page, timeout });
                return;
            }
        } catch {
            // ignore
        }

        try {
            if (await dismissButton.isVisible({ timeout })) {
                this.logger.info('Side sheet detected - clicking Dismiss');
                await ActionUtils.click(dismissButton, { page: this.page, timeout });
            }
        } catch {
            // ignore
        }
    }

    private async waitForCartCountToBeNonZero(): Promise<void> {
        try {
            await this.cartCountBadge().waitFor({
                state: 'visible',
                timeout: parseInt(ENV.TIMEOUTS.DEFAULT),
            });

            await this.page.waitForFunction(
                () => {
                    const el = document.querySelector('#nav-cart-count');
                    if (!el) return false;
                    const count = parseInt((el.textContent || '').trim(), 10);
                    return Number.isFinite(count) && count > 0;
                },
                undefined,
                { timeout: parseInt(ENV.TIMEOUTS.DEFAULT) }
            );
        } catch {
            // ignore - cart count may not update immediately or may be hidden in some locales
        }
    }
}
