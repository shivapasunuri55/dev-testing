import { Locator, Page } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

export class ContactsPage extends BasePage {
    private readonly contactsLink: Locator;
    private readonly createContactLink: Locator;

    constructor(page: Page) {
        super(page);
        this.contactsLink = this.page.getByRole('link', { name: '/uf0c0 Contacts' });
        this.createContactLink = this.page.getByRole('link', { name: 'Create' });
    }

    async openContacts(): Promise<void> {
        this.logStep('Open Contacts');
        await ActionUtils.click(this.contactsLink, { page: this.page });
    }

    async clickCreateContact(): Promise<void> {
        this.logStep('Click Create Contact');
        await ActionUtils.click(this.createContactLink, { page: this.page });
    }
}
