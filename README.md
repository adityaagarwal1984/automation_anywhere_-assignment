content = """# 🎭 Playwright Automation Framework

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
