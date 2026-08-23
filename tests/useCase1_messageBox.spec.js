import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TaskBotPage } from '../pages/TaskBotPage';

test.describe('Use Case 1: Message Box Task Automation', () => {
  let loginPage;
  let taskBotPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    taskBotPage = new TaskBotPage(page);

    const baseUrl = process.env.AA_LOGIN_URL;
    const email = process.env.AA_LOGIN_EMAIL;
    const password = process.env.AA_LOGIN_PASSWORD;

    await loginPage.navigate(baseUrl);
    await loginPage.login(email, password);
  });

  test('TC01 - Create Task Bot, Quick Add Message Box and Save', async ({ page }) => {
    const uniqueBotName = `MessageBox_${Date.now()}`;

    // Step 2 & 3: Navigate and open Task Bot creation modal
    await taskBotPage.navigateToAutomation();
    await taskBotPage.openCreateTaskBotModal();

    // Step 4: Fill mandatory details & create
    await taskBotPage.createTaskBot(uniqueBotName);

    // Step 5: Quick add Message Box
    await taskBotPage.addMessageBoxAction();

    // Step 6: Configure message content
    await taskBotPage.configureMessageBox('hii user');

    // Step 7: Save configuration
    await taskBotPage.saveTask();

    // Verifications & Assertions
    await expect(taskBotPage.saveBtn).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/Failed|Error saving/i);
  });
});