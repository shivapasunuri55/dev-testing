import { Locator, Page } from '@playwright/test';
import { BasePage } from '@/pages/base.page';
import { ActionUtils } from '@/utils/action-utils';

export class LoginPage extends BasePage {
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = this.page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = this.page.getByRole('textbox', { name: 'Password' });
        this.loginButton = this.page.getByText('Login');
    }

    async fillLoginEmail(email: string): Promise<void> {
        this.logStep('Fill login email');
        await ActionUtils.fill(this.emailInput, email, { page: this.page });
    }

    async fillLoginPassword(password: string): Promise<void> {
        this.logStep('Fill login password');
        await ActionUtils.fill(this.passwordInput, password, { page: this.page });
    }

    async clickLogin(): Promise<void> {
        this.logStep('Click login');
        await ActionUtils.click(this.loginButton, { page: this.page });
        // Minimal wait: rely on URL change / navigation in spec assertions.
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Composite login helper.
     * Note: credentials should be provided by the spec via env/config (do not hardcode here).
     */
    async login(email: string, password: string): Promise<void> {
        await this.fillLoginEmail(email);
        await this.fillLoginPassword(password);
        await this.clickLogin();
    }
}
