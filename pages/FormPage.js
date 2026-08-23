import { expect } from '@playwright/test';

export class FormPage {
  constructor(page) {
    this.page = page;

    // Navigation & Creation
    this.automationNav = page.getByRole('link', { name: 'Automation', exact: true });
    this.createDropdown = page.locator('button').filter({ hasText: /^Create$/i }).first();
    this.formOption = page.locator('button, [role="menuitem"], a').filter({ hasText: /^Form/i }).first();
    this.formNameInput = page.locator('input[name="name"], input[aria-label="Name"], label:has-text("Name") ~ div input').first();
    this.createAndEditBtn = page.getByRole('button', { name: /Create\s*&\s*edit/i });

    // Palette & Canvas
    this.textboxPaletteItem = page.locator('.action-tree-node, [role="treeitem"], div, span').filter({ hasText: /^Text Box$/i }).first();
    this.canvasDropZone = page.locator('.form-canvas, .editor-canvas, [data-path*="FormCanvas"]').first();

    // Property Inputs
    this.elementLabelInput = page.locator('label:has-text("Field label") ~ div input, input[name="fieldLabel"], input[name="label"]').first();
    this.hintTextInput = page.locator('label:has-text("Hint text") ~ div input, input[name="hintText"]').first();
    this.tooltipInput = page.locator('label:has-text("Tooltip") ~ div input, input[name="tooltip"]').first();
    this.defaultValueInput = page.locator('label:has-text("Default value") ~ div input, input[name="defaultValue"]').first();
    this.minLengthInput = page.locator('label:has-text("Minimum characters") ~ div input, input[name="minLength"]').first();
    this.maxLengthInput = page.locator('label:has-text("Maximum characters") ~ div input, input[name="maxLength"]').first();

    // Tabs & Rules Section
    this.rulesTab = page.locator('button, [role="tab"], div').filter({ hasText: /^Rules$/i }).first();
    this.addRuleBtn = page.getByRole('button', { name: /Add rule/i }).or(page.locator('button:has-text("Add rule")')).first();
    this.ruleCard = page.locator('.rule-card, [data-path*="RuleCard"], div:has-text("Rule1")').first();

    // Conditions
    this.addConditionBtn = page.getByRole('button', { name: /Add condition/i }).first();
    this.operatorModeSelect = page.locator('button:has-text("AND"), button:has-text("OR"), [name="operator-select"]').first();

    // Actions
    this.addActionBtn = page.getByRole('button', { name: /Add action/i }).first();

    // Save Button
    this.saveBtn = page.getByRole('button', { name: /^Save$/i }).or(page.locator('button:has-text("Save")')).first();
  }

  async navigateToAutomation() {
    await this.automationNav.waitFor({ state: 'visible', timeout: 30000 });
    await this.automationNav.click();
  }

  async openCreateFormModal() {
    await this.createDropdown.waitFor({ state: 'visible', timeout: 30000 });
    await this.createDropdown.click();

    await this.formOption.waitFor({ state: 'visible', timeout: 15000 });
    await this.formOption.click();
  }

  async createForm(name) {
    await this.formNameInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.formNameInput.fill(name);
    await expect(this.formNameInput).toHaveValue(name);

    await expect(this.createAndEditBtn).toBeEnabled({ timeout: 10000 });
    await this.createAndEditBtn.click();
    await this.saveBtn.waitFor({ state: 'visible', timeout: 45000 });
  }

  async addTextboxElements() {
    // Add Textbox 1 (via double-click or drag)
    await this.textboxPaletteItem.waitFor({ state: 'visible', timeout: 20000 });
    await this.textboxPaletteItem.dblclick();
    await this.page.waitForTimeout(500);

    // Add Textbox 2
    await this.textboxPaletteItem.dblclick();
    await this.page.waitForTimeout(500);
  }

  async setTextboxProperties(label, hint, tooltip, defaultValue) {
    if (await this.elementLabelInput.isVisible()) {
      await this.elementLabelInput.fill(label);
    }
    if (await this.hintTextInput.isVisible()) {
      await this.hintTextInput.fill(hint);
    }
    if (await this.tooltipInput.isVisible()) {
      await this.tooltipInput.fill(tooltip);
    }
    if (await this.defaultValueInput.isVisible()) {
      await this.defaultValueInput.fill(defaultValue);
    }
  }

  async openRulesBuilder() {
    await this.saveForm();
    await this.rulesTab.click();
    await expect(this.addRuleBtn).toBeVisible({ timeout: 15000 });
  }

  async createRule(ruleName = 'Rule1') {
    await this.addRuleBtn.click();
    await this.page.waitForTimeout(1000);
    await expect(this.ruleCard).toBeVisible();
  }

  async saveForm() {
    await this.saveBtn.waitFor({ state: 'visible', timeout: 15000 });
    await expect(this.saveBtn).toBeEnabled();
    await this.saveBtn.click();
    await this.page.waitForTimeout(1500);
  }
}