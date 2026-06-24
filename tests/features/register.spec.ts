import {test} from '@playwright/test';
import { ENV } from '../utils/env';
import { RegisterPage } from '../page-objects/RegisterPage';    
import { generateRandomPhone } from '../utils/random'; 

test.describe('Register Page Tests', ()=>{

    test('Test 5: Perform Registration', async ({page})=>{
        const registerPage = new RegisterPage(page);
        const randomPhone = generateRandomPhone();
        await registerPage.navigate();
        await registerPage.enterPhoneNumber(randomPhone);
        await page.waitForTimeout(5000);
        await registerPage.clickLogin();
        await page.pause();
        await registerPage.clickVerify();
        await registerPage.clickDone();
        await page.context().storageState({ path: 'storageStateRegister.json' });
        console.log('Storage saved to storageStateRegister.json!');
        await page.waitForTimeout(2000);
        await registerPage.enterFullName("Atika Test");
        await page.waitForTimeout(2000);
        await registerPage.enterEmail("atika.test+"+Date.now()+"@gmail.com");
        await page.waitForTimeout(2000);
        await registerPage.enterDOB("11","08","1990");
        //await registerPage.enterFullName("Atika Test");
        await page.waitForTimeout(2000);
        //await registerPage.enterFullName("Atika Test");
        await page.waitForTimeout(2000);
        await registerPage.agreeToTerms();
        await registerPage.agreeToPrivacy();
        await registerPage.submit();
        await registerPage.clickDone();
        await registerPage.expectHomePage();
    });

    test('Test 6: Registration with Invalid Name and Email', async ({page})=>{
        const registerPage = new RegisterPage(page);
        const randomPhone = generateRandomPhone();  
        await registerPage.navigate();
        await registerPage.enterPhoneNumber(randomPhone);
        await page.waitForTimeout(5000);
        await registerPage.clickLogin();    
        await page.pause();

        await registerPage.clickVerify();

        await registerPage.clickDone();
        await page.waitForTimeout(2000);
        await registerPage.enterFullName("Atika@123");
        await page.waitForTimeout(2000);
        await registerPage.enterDOB("11","08","1990");
        await registerPage.expectErrorName();
        await registerPage.enterEmail("atika.test+invalidemail");
        await page.waitForTimeout(2000);
        await page.waitForTimeout(2000);
        await registerPage.enterFullName("Atika@123");
        await page.waitForTimeout(2000);
        await registerPage.enterFullName("Atika@123");
        await registerPage.expectErrorEmail();
        await registerPage.expectRegisteRDisabled();
    });

});