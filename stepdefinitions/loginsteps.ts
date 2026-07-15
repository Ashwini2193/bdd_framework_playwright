
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { CustomWorld } from '../utils/world';

let loginPage: LoginPage;

Given('User launches SauceDemo application', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('User enters username {string}', async function (this: CustomWorld, username: string) {
  await loginPage.enterUsername(username);
});

When('User enters password {string}', async function (this: CustomWorld, password: string) {
  await loginPage.enterPassword(password);
});

When('User clicks login button', async function () {
  await loginPage.clickLoginButton();
});

Then('User should navigate to Products page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/inventory/);
});
