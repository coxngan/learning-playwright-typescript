import { test, expect, Locator } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { ENV } from '../src/config/env';

let dashboard: DashboardPage;


test.beforeEach(async ({page}) => {
    dashboard = await new LoginPage(page).loginAs(ENV.credUsername,ENV.credPass);
})

test('Landing to demo page', async ({page}) => {    
    // const dashboard: DashboardPage = 
    // console.log(ENV)
    // await new LoginPage(page).loginAs('automation@test.test','Automation123!');
    await expect(page.getByRole('button', { name: 'Open workspace switcher' })).toBeVisible({
        timeout : 15000
    });

})

test('access project page, make sure it sub menu appears', async ({page}) => {
    dashboard.navigateTo('Projects','Automation');
    const projectContainer: Locator = await dashboard.getMenuLink('Projects','Automation');
    await expect(
        projectContainer.locator('..').locator('..').locator('..')
        .getByRole('link',{name:'Work Items'})
    ).toBeVisible();
})