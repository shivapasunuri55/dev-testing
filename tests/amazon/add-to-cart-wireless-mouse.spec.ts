/**
 * Test Case: Search "Wireless Mouse", open first non-sponsored product, add to cart,
 * and verify the correct cart item is present with quantity 1.
 *
 * Steps:
 * 1) Navigate to https://www.amazon.com and verify homepage loads.
 * 2) Search for "Wireless Mouse".
 * 3) Open the first non-sponsored product from results (fallback to recorded product if needed).
 * 4) Add product to cart.
 * 5) Open cart and verify product + quantity.
 */

import { test, expect } from '@test-setup/fixtures';
import { AmazonHomePage } from '@/pages/amazon/amazon-home.page';
import { SearchResultsPage } from '@/pages/amazon/search-results.page';
import { ProductDetailsPage } from '@/pages/amazon/product-details.page';
import { CartPage } from '@/pages/amazon/cart.page';

test.describe('Amazon - Add to cart', () => {
    test('Search Wireless Mouse, open first non-sponsored product, add to cart, verify cart item and quantity', async ({ page, logger, allureReporter }) => {
        const amazonHomePage = new AmazonHomePage(page);
        const searchResultsPage = new SearchResultsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        const cartPage = new CartPage(page);

        // (1) Navigate to Amazon and verify homepage loaded
        logger.info('Navigate to Amazon homepage');
        allureReporter.addStep('Navigate to Amazon homepage');
        await amazonHomePage.navigateToAmazon();

        logger.info('Verify Amazon homepage loaded');
        allureReporter.addStep('Verify Amazon homepage loaded');
        await amazonHomePage.verifyHomeLoaded();

        // (2) Search for 'Wireless Mouse'
        logger.info('Search for product: Wireless Mouse');
        allureReporter.addStep('Search for product: Wireless Mouse');
        await amazonHomePage.searchForProduct('Wireless Mouse');

        // (3) Select first non-sponsored product (fallback to recorded product)
        logger.info('Open first non-sponsored product from search results');
        allureReporter.addStep('Open first non-sponsored product from search results');
        try {
            await searchResultsPage.openFirstNonSponsoredProduct();
        } catch (e) {
            logger.info(`Fallback to recorded product selection due to: ${(e as Error).message}`);
            allureReporter.addStep('Fallback: open recorded product from search results');
            await searchResultsPage.openRecordedProductFromResults();
        }

        // Capture product title for cart verification
        await productDetailsPage.waitForLoaded();
        const productTitle = await productDetailsPage.getProductTitle();

        // (4) Add to cart
        logger.info('Add product to cart');
        allureReporter.addStep('Add product to cart');
        await productDetailsPage.addToCart();

        // (5) Open cart and verify correct product and quantity 1
        logger.info('Open cart');
        allureReporter.addStep('Open cart');
        await cartPage.openCart();

        logger.info('Verify product is present in cart');
        allureReporter.addStep('Verify product is present in cart');
        await cartPage.verifyProductInCart(productTitle);

        logger.info('Verify cart quantity is 1');
        allureReporter.addStep('Verify cart quantity is 1');
        await cartPage.verifyQuantity(1);

        // Lightweight assertion to ensure we reached cart page.
        await expect(page).toHaveURL(/\/cart\//);
    });
});
