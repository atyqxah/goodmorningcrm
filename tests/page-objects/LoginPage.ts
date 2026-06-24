import {Page} from '@playwright/test';
import {expect} from '@playwright/test'

export class LoginPage{
    private page:Page;
    private inputPhone;
    private btnLogin;
    private btnVerify;
    private btnDone;
    private btnResendCode;

    constructor(page:Page){
        this.page = page;
        this.inputPhone = page.getByRole('textbox', { name: 'Enter your phone number' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
        this.btnVerify = page.getByRole('button', { name: 'Verify' });
        this.btnDone = page.getByRole('button', { name: 'Done' });
        this.btnResendCode = page.getByText('Resend Code');
    }

    async navigate(){
        await this.page.goto('/login');
    }
    async enterPhoneNumber(phoneNumber:string){
        await this.inputPhone.fill(phoneNumber);
    }
    async clickLogin(){
        await this.btnLogin.click();
    }
    async clickVerify(){
        await this.btnVerify.click();
    }
    async clickDone(){
        await this.btnDone.click();
    }   
    async expectOnHCPHomePage(){
        await expect(this.page).toHaveURL(/.*home/);
    }
    async clickResendCode(){
        await this.btnResendCode.click();
    }
    async displayPhoneNumberError(){
        await expect(this.page.getByText('You have entered an invalid phone number')).toBeVisible();
    }
    async expectLoginButtonDisabled(){
        await expect(this.btnLogin).toBeDisabled();
    }
}
