import { test as base, Page } from "@playwright/test";
import { LandingPage } from "../page-objects/LandingPage";
import { LoginPage } from "../page-objects/LoginPage";
import { RegisterPage } from "../page-objects/RegisterPage";
import { UploadReceiptPage } from "../page-objects/UploadReceiptPage";
import { ENV } from "../utils/env"; 


export const test = base.extend<{
  landingPage: LandingPage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  uploadReceiptPage: UploadReceiptPage;
}>({
  landingPage: async ({ page }, use) => {
    const landingPage = new LandingPage(page);
    await use(landingPage);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  registerPage: async ({ page }, use) => {  
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },
  uploadReceiptPage: async ({ page }, use) => {
    const uploadReceiptPage = new UploadReceiptPage(page);
    await use(uploadReceiptPage);
  }
});