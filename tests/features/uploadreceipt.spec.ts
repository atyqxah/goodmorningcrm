import {expect} from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { ENV } from '../utils/env';
import { UploadReceiptPage } from '../page-objects/UploadReceiptPage';
test.describe('Upload Receipt Page Tests', ()=>{

    test('Test 7: View Sample Receipt', async ({page})=>{   
        const uploadReceiptPage = new UploadReceiptPage(page);
        await uploadReceiptPage.navigate();
        await page.waitForTimeout(2000);
        await uploadReceiptPage.clickUploadReceipt();
        await page.waitForTimeout(2000);
        await uploadReceiptPage.clickSample();
        await page.waitForTimeout(2000);
        await uploadReceiptPage.clickClose();
    });
});