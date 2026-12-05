import { Page,Locator, expect } from '@playwright/test';
import { InboxPage } from './InboxPage';

export class DashboardPage {
    
    readonly homeNavbar: Locator;
    readonly draftNavbar: Locator;
    readonly yourWorkNavbar: Locator;
    readonly stickiesNavbar: Locator;
    readonly moreNavbar: Locator;

    constructor(private page: Page){
        this.homeNavbar = page.getByRole('link', { name: 'Home' });
        this.draftNavbar = page.getByRole('link', { name: 'Drafts' });
        this.yourWorkNavbar = page.getByRole('link', { name: 'Your work' });
        this.stickiesNavbar = page.getByRole('link', { name: 'Stickies' });
        this.moreNavbar = page.getByRole('button', { name: 'extended sidebar' });
    }


    async getMenuLink(
        menuName: string,
        linkName: string
    ): Promise<Locator>{
        const menuButton = this.page.getByRole('button', {
        name: menuName
        });

        const buttonContainer = menuButton.locator('xpath=..').locator('xpath=..');

        const targetLink = buttonContainer.getByRole('link', {
        name: linkName
        });

        if (!(await targetLink.isVisible())) {
        await menuButton.click();
        }

        await expect(targetLink).toBeVisible();
        return targetLink;
    }

    async navigateTo(
        menuName: string,
        linkName: string
    ) {
        const targetLink = await this.getMenuLink(menuName,linkName);
        
        await targetLink.click();
    }
    

    

    
}