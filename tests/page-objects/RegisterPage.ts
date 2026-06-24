import {Page, expect} from '@playwright/test';

export class RegisterPage{  
    private page:Page;
    private inputFullName;
    private inputDOBDay;
    private inputDOBMonth;
    private inputDOBYear;
    private inputEmail;
    private chkTerms;
    private chkPrivacy;
    private btnSubmit;
    private btnDone;
    private inputPhone;
    private btnLogin;
    private btnVerify;

    constructor (page:Page){
        this.page = page;
        this.inputPhone = page.getByRole('textbox', { name: 'Enter your phone number' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
        this.inputFullName = page.getByPlaceholder('Full Name');
        this.inputDOBDay = page.getByPlaceholder('DD');
        this.inputDOBMonth = page.getByPlaceholder('MM');
        this.inputDOBYear = page.getByPlaceholder('YYYY');
        this.inputEmail = page.getByRole('textbox', { name: 'Email' });
        this.chkTerms = page.locator('input.ant-checkbox-input').nth(0);;
        this.chkPrivacy = page.locator('input.ant-checkbox-input').nth(1);;
        this.btnSubmit = page.getByRole('button', { name: 'Submit' });
        this.btnDone = page.getByRole('button', { name: 'Done' });
        this.btnVerify = page.getByRole('button', { name: 'Verify' });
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

    async enterFullName(fullName:string){
        await this.inputFullName.focus();
        await this.inputFullName.fill(fullName);
    }
    async enterDOB(day:string, month:string, year:string){
        await this.inputDOBDay.fill(day);
        await this.inputDOBMonth.fill(month);
        await this.inputDOBYear.fill(year);
    }

    async enterEmail(email:string){
        await this.inputEmail.fill(email);
    }

    async agreeToTerms(){
        await this.chkTerms.check();
    }

    async agreeToPrivacy(){
        await this.chkPrivacy.check();
    }

    async submit(){
        await this.btnSubmit.click();
    }

    async clickVerify(){
        await this.btnVerify.click();
    }

    async clickDone(){
        await this.btnDone.click();
    }

    async expectHomePage(){
        await expect(this.page).toHaveURL(/.*home/);
    }

    async expectErrorName(){
        await expect(this.page.getByText('Please avoid using special characters in name')).toBeVisible();
    }
    async expectErrorEmail(){
        await expect(this.page.getByText('Please enter a valid email address')).toBeVisible();
    }   
    async expectRegisteRDisabled(){
        await expect(this.btnSubmit).toBeDisabled();    
    }

}

