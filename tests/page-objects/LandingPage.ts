import {Page} from '@playwright/test';
import {expect} from '@playwright/test';

export class LandingPage{
    private page:Page;
    private btnNext;
    private btnGetStarted;

    constructor(page:Page){
        this.page = page;
        this.btnNext = page.getByRole('button', { name: 'Next' });
        this.btnGetStarted = page.getByRole('button', { name: 'Get Started' });
    }

    async navigate(){
        await this.page.goto('/landing');
    }

    async clickNext(){
        await this.btnNext.click();
    }

    async clickGetStarted(){
        await this.btnGetStarted.click();
    }

    async expectOnLoginPage(){
        await expect(this.page).toHaveURL(/.*login/);
    }

}
