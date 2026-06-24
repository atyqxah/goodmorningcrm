import { test, expect } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import {ENV} from '../utils/env';   

test.describe('Landing Page Tests', ()=>{

    test('Test 1: Navigate to Landing Page and Click Next', async ({page})=>{
        const landingPage = new LandingPage(page);
        await landingPage.navigate();
        await landingPage.clickNext();
        await landingPage.clickNext();
        await landingPage.clickGetStarted();
        await landingPage.expectOnLoginPage();
    });

});