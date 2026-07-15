
import { Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async enterUsername(username: string) {
    await this.page.fill('#user-name', username);
  }

  async enterPassword(password: string) {
    await this.page.fill('#password', password);
  }

  async clickLoginButton() {
    await this.page.click('#login-button');
  }
}
