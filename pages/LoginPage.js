export class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.locator(
      'input[name="username"], input[type="email"], #username'
    );

    this.passwordInput = page.locator(
      'input[name="password"], input[type="password"], #password'
    );

    this.loginButton = page.locator(
      'button[type="submit"], button:has-text("Log in")'
    );
  }

  async navigate(url) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 120000
    });
  }

  async login(username, password) {
    await this.usernameInput.waitFor({
      state: 'visible',
      timeout: 60000
    });

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    await this.loginButton.click();

    await this.page.waitForLoadState('domcontentloaded');
  }
}