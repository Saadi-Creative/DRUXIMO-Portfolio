---
name: Testing Guidelines
description: Rules for writing and fixing tests in this project.
applyTo: "**/tests/**,**/__tests__/**,**/*.test.*,**/*.spec.*"
---

- Follow the existing test setup and utilities. Do not add a new framework.
- Test behavior, not implementation details.
- Do not weaken assertions or skip failing tests to get green.
- Do not change production code just to satisfy a wrong test.
- Run only the test files you touched, unless asked for the full suite.
- Report failures honestly. Never claim a test passed unless it ran.