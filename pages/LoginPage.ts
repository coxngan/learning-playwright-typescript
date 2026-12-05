import { Page,Locator, expect } from '@playwright/test';
import { DashboardPage } from './DashboardPage';
// https://demo.open-todo.app/

export class LoginPage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly continueButton: Locator;
    readonly goToWorkspaceButton: Locator;


    constructor(private page: Page) {
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.goToWorkspaceButton = page.getByRole('button', { name: 'Go to workspace' });
    }

    async loginAs(email: string , password: string): Promise<DashboardPage> {
        // await this.page.goto('http://localhost:8083/');
        await this.page.goto('');
        await this.emailInput.fill(email);
        await this.continueButton.click();
        await this.passwordInput.fill(password);
        expect(this.goToWorkspaceButton).toBeEnabled();
        await this.goToWorkspaceButton.click();

        await expect(this.page.getByRole('button', { name: 'Open workspace switcher' })).toBeVisible({
            timeout : 15000
        });
        return new DashboardPage(this.page);
    }
}