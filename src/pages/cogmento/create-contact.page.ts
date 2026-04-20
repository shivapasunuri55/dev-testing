import { Page, Browser, BrowserContext, Locator } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

export type CreateContactData = {
    firstName?: string;
    lastName?: string;
    email?: string;
    number?: string;
    streetAddress?: string;
};

export class CreateContactPage extends BasePage {
    constructor(page: Page, context?: BrowserContext, browser?: Browser) {
        super(page, context, browser);
    }

    private firstNameField(): Locator {
        return this.page.locator('input[name="first_name"]');
    }

    private lastNameField(): Locator {
        return this.page.locator('input[name="last_name"]');
    }

    private contactEmailField(): Locator {
        return this.page.getByRole('textbox', { name: 'Email address' });
    }

    private contactNumberField(): Locator {
        return this.page.getByRole('textbox', { name: 'Number' });
    }

    private streetAddressField(): Locator {
        return this.page.getByRole('textbox', { name: 'Street Address' });
    }

    private saveButton(): Locator {
        return this.page.getByRole('button', { name: 'Save' });
    }

    async fillFirstName(firstName: string): Promise<void> {
        this.logStep(`Fill First Name: ${firstName}`);
        await ActionUtils.fill(this.firstNameField(), firstName, { page: this.page });
    }

    async fillLastName(lastName: string): Promise<void> {
        this.logStep(`Fill Last Name: ${lastName}`);
        await ActionUtils.fill(this.lastNameField(), lastName, { page: this.page });
    }

    async fillContactEmail(email: string): Promise<void> {
        this.logStep(`Fill Email address: ${email}`);
        await ActionUtils.fill(this.contactEmailField(), email, { page: this.page });
    }

    async fillContactNumber(number: string): Promise<void> {
        this.logStep(`Fill Number: ${number}`);
        await ActionUtils.fill(this.contactNumberField(), number, { page: this.page });
    }

    async fillStreetAddress(streetAddress: string): Promise<void> {
        this.logStep(`Fill Street Address: ${streetAddress}`);
        await ActionUtils.fill(this.streetAddressField(), streetAddress, { page: this.page });
    }

    async clickSave(): Promise<void> {
        this.logStep('Click Save');
        await ActionUtils.click(this.saveButton(), { page: this.page });
    }

    async createContact(data: CreateContactData): Promise<void> {
        this.logStep('Create contact');

        if (data.firstName !== undefined) {
            await this.fillFirstName(data.firstName);
        }

        if (data.lastName !== undefined) {
            await this.fillLastName(data.lastName);
        }

        if (data.email !== undefined) {
            await this.fillContactEmail(data.email);
        }

        if (data.number !== undefined) {
            await this.fillContactNumber(data.number);
        }

        if (data.streetAddress !== undefined) {
            await this.fillStreetAddress(data.streetAddress);
        }

        await this.clickSave();
    }

    /**
     * No explicit success indicator locator was provided in the spec.
     * Verification should be done via BasePage.getCurrentUrl()/getPageContent() in tests.
     */
    getSuccessIndicator(): Locator | null {
        return null;
    }
}
