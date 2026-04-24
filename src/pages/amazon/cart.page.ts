import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';
import { ENV } from '@config/env';

export class CartPage extends BasePage {
    // Stable locators for Amazon cart
    private readonly cartLink: Locator;
    private readonly cartHeading: Locator;
    private readonly cartItemsContainer: Locator;
    private readonly cartItemTitle: Locator;
    private readonly quantityDropdown: Locator;
    private readonly quantityValueText: Locator;

    constructor(page: Page) {
        super(page);

        // Cart icon/link in header
        this.cartLink = this.page.locator('#nav-cart');

        // Cart page heading
        this.cartHeading = this.page.getByRole('heading', { name: /Shopping Cart/i });

        // Cart items container and line item title
        this.cartItemsContainer = this.page.locator('#sc-active-cart');
        this.cartItemTitle = this.page.locator('span.sc-product-title');

        // Quantity controls (Amazon uses a select in many experiences; fallback to visible quantity text)
        this.quantityDropdown = this.page.locator('select[name="quantity"]');
        this.quantityValueText = this.page.locator('span.sc-quantity-text');
    }

    /**
     * Open the cart from the header and wait for cart page to load.
     */
    async openCart(): Promise<void> {
        this.logStep('Open cart');

        await ActionUtils.click(this.cartLink, { page: this.page, timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });
        await this.page.waitForLoadState('domcontentloaded');

        // Wait for cart page to be ready
        await this.cartHeading.waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });
        await this.cartItemsContainer.waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });
        await this.cartItemTitle.first().waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });
    }

    /**
     * Verify a product is present in the cart by matching full or partial title.
     */
    async verifyProductInCart(expectedTitleOrPartial: string): Promise<void> {
        this.logStep(`Verify product in cart contains: ${expectedTitleOrPartial}`);

        await this.cartItemTitle.first().waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });

        const titles = this.cartItemTitle;
        const count = await titles.count();
        expect(count, 'Expected at least one cart line item').toBeGreaterThan(0);

        let found = false;
        for (let i = 0; i < count; i++) {
            const titleText = (await titles.nth(i).innerText()).trim();
            if (titleText.toLowerCase().includes(expectedTitleOrPartial.toLowerCase())) {
                found = true;
                break;
            }
        }

        expect(found, `Expected to find product title containing: ${expectedTitleOrPartial}`).toBeTruthy();
    }

    /**
     * Verify quantity for the first cart line item.
     */
    async verifyQuantity(expectedQty: number): Promise<void> {
        this.logStep(`Verify cart quantity is: ${expectedQty}`);

        await this.cartItemTitle.first().waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });

        // Prefer dropdown value when present
        if (await this.quantityDropdown.first().isVisible().catch(() => false)) {
            const value = await this.quantityDropdown.first().inputValue();
            expect(Number(value), 'Cart quantity dropdown value mismatch').toBe(expectedQty);
            return;
        }

        // Fallback: quantity displayed as text
        await this.quantityValueText.first().waitFor({ state: 'visible', timeout: parseInt(ENV.TIMEOUTS.DEFAULT) });
        const qtyText = (await this.quantityValueText.first().innerText()).trim();
        const qty = Number(qtyText);
        expect(qty, 'Cart quantity text mismatch').toBe(expectedQty);
    }
}
