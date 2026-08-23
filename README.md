# 🎭 Playwright Automation Framework

**Robust, maintainable End-to-End test suite powered by Playwright and the Page Object Model (POM)**

[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

---

## 🌟 Key Highlights

- 🧩 **Page Object Model (POM):** Clean separation between UI locators, user interactions, and test logic.
- ⚡ **Fast & Parallel:** Optimized Playwright configurations for multi-browser execution.
- 🔐 **Environment Configuration:** Secure handling of base URLs and credentials via `.env`.
- 📊 **Rich HTML Reporting:** Built-in traces, screenshots, and video recordings on test failure.

---

## 📂 Repository Architecture

```plaintext
├── pages/
│   ├── LoginPage.js               # Locators & authentication actions
│   └── TaskBotPage.js             # Canvas, actions panel, & properties methods
├── tests/
│   └── useCase1_messageBox.spec.js # Use Case 1 test specification
├── .env.example                   # Sample environment configuration
├── playwright.config.js           # Playwright timeouts, runners & reporters config
├── package.json                   # Project dependencies and test scripts
└── README.md                      # Setup and execution guide
```

---

## ⚡ Quick Start

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) installed.

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-link>
cd <your-repo-folder>

# Install project dependencies
npm install

# Download required browser binaries
npx playwright install --with-deps
```

### 3. Environment Setup
```bash
# Create local environment file
cp .env.example .env
```
> Edit `.env` with your actual test credentials and target application URL.

---

## 🚀 Test Execution Commands

| Command | Action |
| :--- | :--- |
| `npx playwright test` | Run all test suites in headless mode |
| `npx playwright test --ui` | Launch interactive Playwright **UI Mode** |
| `npx playwright test --headed` | Execute tests with visible browser windows |
| `npx playwright test tests/useCase1_messageBox.spec.js` | Run only Use Case 1 |
| `npx playwright test --debug` | Open Playwright Inspector for step-by-step debugging |
| `npx playwright show-report` | Open the generated HTML execution report |

---

## 📄 Core Modules

- **`LoginPage.js`**: Handles authentication workflows, session storage, and input validations.
- **`TaskBotPage.js`**: Manages complex canvas interactions, sidebar drag-and-drop, and property panel verifications.
- **`useCase1_messageBox.spec.js`**: Validates automated task configuration and end-to-end message box scenarios.

---

<div align="center">

Built with precision for reliable test automation.

</div>
