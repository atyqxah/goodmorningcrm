import {expect} from '@playwright/test';
import {LoginPage} from '../page-objects/LoginPage';
import { test } from '../fixtures/test-fixtures';
import {ENV} from '../utils/env';

test.describe ('Login Page Tests', ()=>{

    test('Test 2: Resend Code Functionality', async ({page})=>{ 

        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.enterPhoneNumber(ENV.phone);
        await loginPage.clickLogin();
        await page.waitForTimeout(61000); // wait for 61 seconds before clicking resend
        await loginPage.clickResendCode();
    });

    test('Test 3: Invalid Phone Number', async ({page})=>{ 

        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.enterPhoneNumber(ENV.invalidPhone);
        await loginPage.clickLogin();
        await loginPage.expectLoginButtonDisabled();
        await loginPage.displayPhoneNumberError();
    });

    test('Test 4: Perform Login', async ({page})=>{ 

        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.enterPhoneNumber(ENV.phone);
        await loginPage.clickLogin();
        await page.pause();
        await loginPage.clickVerify();
        await loginPage.clickDone();
        await loginPage.expectOnHCPHomePage();
        await page.context().storageState({ path: 'storageState.json' });
        console.log('Storage saved to storageState.json!');

    });

});