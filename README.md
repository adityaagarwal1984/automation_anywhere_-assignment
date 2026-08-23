Automation Anywhere - Test Automation Suite
Automated End-to-End test suite for Automation Anywhere Control Room Community Edition using Playwright and the Page Object Model (POM) design pattern.

Tech Stack & Framework
Test Framework: Playwright (Node.js)

Language: JavaScript (ES6+)

Design Pattern: Page Object Model (POM)

Test Runner / Reporter: Playwright Test Runner & HTML Reporter

Project Structure
Plaintext
├── pages/
│   ├── LoginPage.js               # Locators & authentication actions
│   └── TaskBotPage.js             # Canvas, actions panel, & properties methods
├── tests/
│   └── useCase1_messageBox.spec.js # Use Case 1 test specification
├── .env.example                   # Sample environment configuration
├── playwright.config.js           # Playwright timeouts, runners & reporters config
├── package.json                   # Project dependencies and test scripts
└── README.md                      # Setup and execution guide
Features & Coverage
Use Case 1: Message Box Task Automation
Authentication: Automated login handling single-page application (SPA) redirects.

Navigation: Left sidebar navigation directly to the Automation repository.

Task Bot Creation: Dynamic task bot naming (using timestamps to prevent collision) with modal submission.

Canvas Actions: Canvas Quick Add trigger, action search palette querying for Message box, and node addition.

Right Panel Configuration: Targeting the required contenteditable display message field and entering custom alert strings.

State Persistence: Task save execution and UI error state assertions.

Prerequisites
Node.js: v16.x or higher

npm: v8.x or higher

Active Automation Anywhere Community Edition credentials

Setup Instructions
Clone the repository:

Bash
git clone https://github.com/adityaagarwal1984/automation_anywhere_-assignment.git
cd automation_anywhere_-assignment
Install dependencies:

Bash
npm install
Install Playwright browser binaries:

Bash
npx playwright install chromium
Environment Configuration:
Copy .env.example to .env (or ensure your test file contains valid credentials):

Bash
cp .env.example .env
Test Execution
Run Use Case 1 (Headed Mode):

Bash
npx playwright test tests/useCase1_messageBox.spec.js --headed
Run in Headless Mode:

Bash
npx playwright test tests/useCase1_messageBox.spec.js
View Test Execution Report:

Bash
npx playwright show-report
Key Notes & Considerations
Single Session Enforcement (UM1121): Automation Anywhere allows only one active session per user account. Ensure manual browser tabs are closed before test execution.

Custom UI Handling: Implements keyboard-based interaction and scoping for custom web components, shadow DOM-like overlays, and contenteditable inputs.
