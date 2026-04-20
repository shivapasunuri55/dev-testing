import { test, expect } from '@test-setup/fixtures';
import { BasePage } from '@/pages/base.page';
import { LoginPage } from '@/pages/cogmento/login.page';
import { ContactsPage } from '@/pages/cogmento/contacts.page';
import { CreateContactPage } from '@/pages/cogmento/create-contact.page';

test('Login → Contacts → Create Contact → Save → Verify created', async ({ page }) => {
    const email = process.env.COGMENTO_EMAIL;
    const password = process.env.COGMENTO_PASSWORD;

    if (!email || !password) {
        throw new Error('Missing required env vars: COGMENTO_EMAIL / COGMENTO_PASSWORD');
    }

    const basePage = new (class extends BasePage { })(page);
    const loginPage = new LoginPage(page);
    const contactsPage = new ContactsPage(page);
    const createContactPage = new CreateContactPage(page);

    const unique = Date.now();
    const firstName = `Some First Name ${unique}`;
    const lastName = `Your Last Name ${unique}`;
    const contactEmail = `example+${unique}@example.com`;
    const contactNumber = '1234567890';
    const streetAddress = '123 Main St';

    await test.step('navigate', async () => {
        // Step 7 (recorded): await page.goto('https://ui.freecrm.com');
        await page.goto('https://ui.freecrm.com');
    });

    await test.step('login', async () => {
        await loginPage.fillLoginEmail(email);
        await loginPage.fillLoginPassword(password);
        await loginPage.clickLogin();
    });

    await test.step('open contacts', async () => {
        await contactsPage.openContacts();
    });

    await test.step('create contact', async () => {
        await contactsPage.clickCreateContact();
        await createContactPage.fillFirstName(firstName);
        await createContactPage.fillLastName(lastName);
        await createContactPage.fillContactEmail(contactEmail);
        await createContactPage.fillContactNumber(contactNumber);
        await createContactPage.fillStreetAddress(streetAddress);
    });

    await test.step('save', async () => {
        await createContactPage.clickSave();
        await page.waitForLoadState('domcontentloaded');
    });

    await test.step('verify created', async () => {
        await expect(page).toHaveURL(/\/contacts/i);

        const content = await basePage.getPageContent();
        expect(content).toContain(firstName);
        expect(content).toContain(contactEmail);
    });
});
