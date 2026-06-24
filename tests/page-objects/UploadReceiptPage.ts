import { Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class UploadReceiptPage {
  private page: Page;
  private btnUploadReceipt;
  private btnSubmit;
  private btnDone;  
  private btnSample;
  private btnClose;
 // private receiptUploadArea;
  private inputFile;

  constructor(page: Page) {
    this.page = page;
    this.btnUploadReceipt = page.locator('div.center-grid:has-text("Upload Receipt")');
    this.btnSubmit = page.getByRole("button", { name: "Submit" });
    this.btnDone = page.getByRole("button", { name: "Done" });
    this.btnSample = page.locator('img').nth(4);
    this.btnClose = page.getByRole('button', { name: 'Close' });
    //this.receiptUploadArea = page.locator('div').filter({ hasText: 'Upload a photo of your receipt' }).nth(5);
    this.inputFile = this.page.locator('input[type="file"]');
  }
  async navigate() {
    await this.page.goto("/home");
  }
  async clickUploadReceipt() {
    await this.btnUploadReceipt.click();
  } 
  async clickSubmit() {   
    await this.btnSubmit.click();
  }
  async clickDone() {
    await this.btnDone.click();
  }
  async clickSample() {
    await this.btnSample.click();
  }
  async clickClose() {
    await this.btnClose.click();
  }
  async uploadReceipt(filePath: string) {
    await this.inputFile.setInputFiles(filePath);
  }
  async expectSampleReceiptVisible() {
    await expect(this.page.getByText('Receipt Sample')).toBeVisible();
  }
  async expectOnUploadReceiptPage() {
    await expect(this.page).toHaveURL(/.*home/);
  }

}


  

