import { Page,Locator } from '@playwright/test';

export class InboxPage {
    readonly addTask: Locator;
    readonly inbox: Locator;
    readonly today: Locator;
    // inboxData: Locator;

    constructor(private page: Page){
        this.addTask = page.getByRole('button', { name: 'Add task' });
        this.inbox = page.getByRole('button', { name: 'Inbox' });
        this.today = page.getByRole('button', { name: 'Today' });
        // this.inboxData = page.get('button', { name: 'Today' });
    }



    

    
}