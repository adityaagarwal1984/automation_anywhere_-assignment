import { expect } from '@playwright/test';

export class TaskBotPage {
  constructor(page) {
    this.page = page;

    // Navigation & Dropdown
    this.automationNav = page.getByRole('link', { name: 'Automation', exact: true });
    this.createDropdown = page.locator('button').filter({ hasText: /^Create$/i }).first();
    this.taskBotOption = page.locator('button, [role="menuitem"], a').filter({ hasText: /^Task Bot/i }).first();
    this.botNameInput = page.locator('input[name="name"], input[aria-label="Name"], label:has-text("Name") ~ div input').first();
    this.createAndEditBtn = page.getByRole('button', { name: /Create\s*&\s*edit/i });

    // Quick Add on Canvas
    this.commandQuickAddBtn = page.locator('button[name="taskbot-node-quick-add"][data-node-type="command"], button:has-text("Quick add")').last();
    this.messageBoxResultItem = page.locator('div, span, li, button').filter({ hasText: /^Message box$/i }).last();

    // Right-panel: Targets the required message display textbox specifically
    this.messageTextInput = page.locator('div[role="textbox"][contenteditable="true"]').nth(1);

    // Header Save Button
    this.saveBtn = page.getByRole('button', { name: /^Save$/i }).or(page.locator('button:has-text("Save")')).first();
  }

  async navigateToAutomation() {
    await this.automationNav.waitFor({ state: 'visible', timeout: 30000 });
    await this.automationNav.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openCreateTaskBotModal() {
    await this.createDropdown.waitFor({ state: 'visible', timeout: 30000 });
    await this.createDropdown.click();

    await this.taskBotOption.waitFor({ state: 'visible', timeout: 15000 });
    await this.taskBotOption.click();
  }

  async createTaskBot(name) {
    await this.botNameInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.botNameInput.click();
    await this.botNameInput.fill('');
    await this.botNameInput.fill(name);
    await expect(this.botNameInput).toHaveValue(name);

    await expect(this.createAndEditBtn).toBeEnabled({ timeout: 10000 });
    await this.createAndEditBtn.click();

    await this.commandQuickAddBtn.waitFor({ state: 'visible', timeout: 45000 });
  }

  async addMessageBoxAction() {
    // 1. Open Quick Add
    await this.commandQuickAddBtn.click();
    await this.page.waitForTimeout(500);

    // 2. Search 'message box'
    await this.page.keyboard.type('message box');
    await this.page.waitForTimeout(800);

    // 3. Select Message box
    await this.messageBoxResultItem.waitFor({ state: 'visible', timeout: 15000 });
    await this.messageBoxResultItem.click();
    await this.page.waitForTimeout(1000);
  }

  async configureMessageBox(message = 'hii user') {
    // Wait for the contenteditable input (index 1 is the 'Enter the message to display' field)
    await this.messageTextInput.waitFor({ state: 'visible', timeout: 25000 });
    await this.messageTextInput.click();
    
    // Type into contenteditable div via keyboard
    await this.page.keyboard.type(message);

    // Verify insertion
    await expect(this.messageTextInput).toContainText(message);
  }

  async saveTask() {
    await this.saveBtn.waitFor({ state: 'visible', timeout: 15000 });
    await expect(this.saveBtn).toBeEnabled();
    await this.saveBtn.click();
    await this.page.waitForTimeout(2000);
  }
}