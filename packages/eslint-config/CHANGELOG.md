# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.3.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.3.1...@w5s/eslint-config@7.3.2) (2026-12-09)

**Note:** Version bump only for package @w5s/eslint-config

## [7.3.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.3.0...@w5s/eslint-config@7.3.1) (2026-12-07)

**Note:** Version bump only for package @w5s/eslint-config

# [7.3.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.2.0...@w5s/eslint-config@7.3.0) (2026-12-01)

### ✨ Features

- Update format and lint scripts to use managed-script across multiple packages ([9f03a41](https://github.com/w5s/project-config/commit/9f03a41)) 

### 🐛 Bug Fixes

- Add restriction for for...in statements to encourage use of for...of ([8961f29](https://github.com/w5s/project-config/commit/8961f29))

**Note:** Version bump only for package @w5s/eslint-config

# [7.2.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.1.2...@w5s/eslint-config@7.2.0) (2026-11-23)

### ✨ Features

- Add eslint-plugin-regex to eslint-config ([2341b0d](https://github.com/w5s/project-config/commit/2341b0d)) 
- Add markdown schema validation and update ESLint rules ([c7e9f56](https://github.com/w5s/project-config/commit/c7e9f56))

**Note:** Version bump only for package @w5s/eslint-config

## [7.1.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.1.1...@w5s/eslint-config@7.1.2) (2026-10-13)

### 🐛 Bug Fixes

- Fix markdown/no-multiple-h1 not resolved in recommended preset ([dd1ee98](https://github.com/w5s/project-config/commit/dd1ee98))

**Note:** Version bump only for package @w5s/eslint-config

## [7.1.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.1.0...@w5s/eslint-config@7.1.1) (2026-10-13)

### 🐛 Bug Fixes

- Allow title in frontmatter independently from h1 ([184290b](https://github.com/w5s/project-config/commit/184290b))

**Note:** Version bump only for package @w5s/eslint-config

# [7.1.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@7.0.0...@w5s/eslint-config@7.1.0) (2026-10-08)

### ✨ Features

- Add eslint-plugin-json-schema-validator-2 for JSON Schema validation support ([65d169a](https://github.com/w5s/project-config/commit/65d169a)) 
- Add JSON and YAML schema validation support ([2f50ebe](https://github.com/w5s/project-config/commit/2f50ebe)) 
- Add support for TOML files in ESLint configuration ([429b49b](https://github.com/w5s/project-config/commit/429b49b)) 
- Add TOML schema validation support ([95af16f](https://github.com/w5s/project-config/commit/95af16f))

**Note:** Version bump only for package @w5s/eslint-config

# [7.0.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@7.0.0) (2026-10-02)

### ♻ Code Refactoring

- Remove extensionToGlob ([e0aaf08](https://github.com/w5s/project-config/commit/e0aaf08)) 

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add GitHub Actions linting support via eslint-plugin-github-actions-2 ([c7fc6e1](https://github.com/w5s/project-config/commit/c7fc6e1)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add namespace for generated configurations ([eea81ad](https://github.com/w5s/project-config/commit/eea81ad)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add Project.glob ([b10711b](https://github.com/w5s/project-config/commit/b10711b)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing names to jsonc sort configs ([068dca9](https://github.com/w5s/project-config/commit/068dca9)) 
- Add missing namespace handling for node, stylistic and unused-imports ([a095006](https://github.com/w5s/project-config/commit/a095006)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470)) 

### 💥 BREAKING CHANGES

* use Project.glob instead

# [6.0.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@6.0.0) (2026-10-01)

### ♻ Code Refactoring

- Remove extensionToGlob ([e0aaf08](https://github.com/w5s/project-config/commit/e0aaf08)) 

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add GitHub Actions linting support via eslint-plugin-github-actions-2 ([c7fc6e1](https://github.com/w5s/project-config/commit/c7fc6e1)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add namespace for generated configurations ([eea81ad](https://github.com/w5s/project-config/commit/eea81ad)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add Project.glob ([b10711b](https://github.com/w5s/project-config/commit/b10711b)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing names to jsonc sort configs ([068dca9](https://github.com/w5s/project-config/commit/068dca9)) 
- Add missing namespace handling for node, stylistic and unused-imports ([a095006](https://github.com/w5s/project-config/commit/a095006)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470)) 

### 💥 BREAKING CHANGES

* use Project.glob instead

# [5.0.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@5.0.0) (2026-09-22)

### ♻ Code Refactoring

- Remove extensionToGlob ([e0aaf08](https://github.com/w5s/project-config/commit/e0aaf08)) 

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add namespace for generated configurations ([eea81ad](https://github.com/w5s/project-config/commit/eea81ad)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add Project.glob ([b10711b](https://github.com/w5s/project-config/commit/b10711b)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing namespace handling for node, stylistic and unused-imports ([a095006](https://github.com/w5s/project-config/commit/a095006)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470)) 

### 💥 BREAKING CHANGES

* use Project.glob instead

# [4.0.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@4.0.0) (2026-09-22)

### ♻ Code Refactoring

- Remove extensionToGlob ([e0aaf08](https://github.com/w5s/project-config/commit/e0aaf08)) 

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add namespace for generated configurations ([eea81ad](https://github.com/w5s/project-config/commit/eea81ad)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add Project.glob ([b10711b](https://github.com/w5s/project-config/commit/b10711b)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470)) 

### 💥 BREAKING CHANGES

* use Project.glob instead

# [3.40.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.40.0) (2026-09-17)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470))

**Note:** Version bump only for package @w5s/eslint-config

# [3.39.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.39.0) (2026-09-17)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add nested option for extensionsToGlob ([50150b4](https://github.com/w5s/project-config/commit/50150b4)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470))

**Note:** Version bump only for package @w5s/eslint-config

# [3.38.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.38.0) (2026-09-16)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470))

**Note:** Version bump only for package @w5s/eslint-config

# [3.37.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.37.0) (2026-09-16)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add lefthook-config ([d8b837c](https://github.com/w5s/project-config/commit/d8b837c)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add todo and overrides ([1cc7e89](https://github.com/w5s/project-config/commit/1cc7e89)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470))

**Note:** Version bump only for package @w5s/eslint-config

# [3.36.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.36.0) (2026-09-07)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add support for restricted syntax in ESLint configuration ([34d8e37](https://github.com/w5s/project-config/commit/34d8e37)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Add built files ([d4e71b4](https://github.com/w5s/project-config/commit/d4e71b4)) 
- Add missing plugins ([94bfce8](https://github.com/w5s/project-config/commit/94bfce8)) 
- Add missing stylistic options to defineConfig for improved code consistency ([1e8baeb](https://github.com/w5s/project-config/commit/1e8baeb)) 
- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d)) 
- Update type assertion for config array in ts function ([e8ef470](https://github.com/w5s/project-config/commit/e8ef470))

**Note:** Version bump only for package @w5s/eslint-config

# [3.35.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.35.0) (2026-09-02)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Enable stylistic type checked rules ([affd568](https://github.com/w5s/project-config/commit/affd568)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.34.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.34.0) (2026-08-31)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix typing error ([accecda](https://github.com/w5s/project-config/commit/accecda)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.33.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.33.0) (2026-08-31)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix jsx-one-expression-per-line and allow single-line ([e13a76d](https://github.com/w5s/project-config/commit/e13a76d)) 
- Fix missing jsx plugin ([6891124](https://github.com/w5s/project-config/commit/6891124)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.32.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.32.0) (2026-08-31)

### ✨ Features

- Add default restricted import paths ([f43092d](https://github.com/w5s/project-config/commit/f43092d)) 
- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add restricted globals management ([5e7d6f0](https://github.com/w5s/project-config/commit/5e7d6f0)) 
- Add restricted import paths management ([7b495c8](https://github.com/w5s/project-config/commit/7b495c8)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix naming for import paths ([d463e1a](https://github.com/w5s/project-config/commit/d463e1a)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix strange restrictedImportsPaths implementation ([6c1a235](https://github.com/w5s/project-config/commit/6c1a235)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.31.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.31.0) (2026-08-27)

### ✨ Features

- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Correct placement of tsCustomRules in ESLint configuration for TypeScript ([3b98ce5](https://github.com/w5s/project-config/commit/3b98ce5)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Fix unused imports plugin inclusion in defineConfig to ensure rules are applied correctly ([7396063](https://github.com/w5s/project-config/commit/7396063)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.30.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.30.0) (2026-08-27)

### ✨ Features

- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Ajuste ts/no-misused-promises to avoid false positive with void checks ([57a12e1](https://github.com/w5s/project-config/commit/57a12e1)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Remove unused export of esStylistic function ([048fe74](https://github.com/w5s/project-config/commit/048fe74)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.29.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.29.0) (2026-08-26)

### ✨ Features

- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62)) 
- Update markdown configuration to enhance code embedding and relax rules ([e30ab6d](https://github.com/w5s/project-config/commit/e30ab6d))

**Note:** Version bump only for package @w5s/eslint-config

# [3.28.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.28.0) (2026-08-25)

### ✨ Features

- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Change stylistic jsdoc default recommended configuration ([5a8fb9d](https://github.com/w5s/project-config/commit/5a8fb9d)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Fix unicorn duplicate array-at ([a7b887a](https://github.com/w5s/project-config/commit/a7b887a)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.27.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.27.0) (2026-08-07)

### ✨ Features

- Add eslint type aware rules ([#4494](https://github.com/w5s/project-config/issues/4494)) ([c3fa944](https://github.com/w5s/project-config/commit/c3fa944)) 
- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.26.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.26.0) (2026-08-06)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.25.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.25.0) (2026-08-06)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix Project import duplication ([f1ed98a](https://github.com/w5s/project-config/commit/f1ed98a)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.24.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.24.0) (2026-07-29)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.23.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.23.0) (2026-07-29)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.22.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.22.0) (2026-07-29)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.21.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.21.0) (2026-07-27)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.20.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.20.0) (2026-07-21)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Adjust test/expect-expect ([2ef7af4](https://github.com/w5s/project-config/commit/2ef7af4)) 
- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix recommended rules included with configuration ([9bbfddc](https://github.com/w5s/project-config/commit/9bbfddc)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.19.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.19.0) (2026-07-21)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.18.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.18.0) (2026-07-21)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.17.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.17.0) (2026-07-20)

### ✨ Features

- Add ignoreGitModules option (default to true) ([1a3385f](https://github.com/w5s/project-config/commit/1a3385f)) 
- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Add unused-imports configuration to ESLint setup ([d84a237](https://github.com/w5s/project-config/commit/d84a237)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Handle unused-imports conflicts ([9f15d80](https://github.com/w5s/project-config/commit/9f15d80)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix built files ([5a8396d](https://github.com/w5s/project-config/commit/5a8396d)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix ignored changelog files ([104fada](https://github.com/w5s/project-config/commit/104fada)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.16.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.16.0) (2026-07-09)

### ✨ Features

- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.15.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.15.0) (2026-07-09)

### ✨ Features

- Add JSX configuration and support for jsx-a11y plugin ([fb83ab9](https://github.com/w5s/project-config/commit/fb83ab9)) 
- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.14.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.14.0) (2026-07-08)

### ✨ Features

- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 
- Update TypeScript rules and add consistent-type-assertions rule ([71b0eb1](https://github.com/w5s/project-config/commit/71b0eb1)) 

### 🐛 Bug Fixes

- Disable &#x27;ts/no-var-requires&#x27; rule as it is deprecated ([f68f7b3](https://github.com/w5s/project-config/commit/f68f7b3)) 
- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1)) 
- Update jsdoc configuration for TypeScript support and improve turbo.json structure ([c6e2e62](https://github.com/w5s/project-config/commit/c6e2e62))

**Note:** Version bump only for package @w5s/eslint-config

# [3.13.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.13.0) (2026-07-07)

### ✨ Features

- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 

### 🐛 Bug Fixes

- Disable next as default enabled ([6a1dff8](https://github.com/w5s/project-config/commit/6a1dff8)) 
- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f)) 
- Fix unicorn config to use default files for ESLint rules ([d7ca4a1](https://github.com/w5s/project-config/commit/d7ca4a1))

**Note:** Version bump only for package @w5s/eslint-config

# [3.12.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.12.0) (2026-07-06)

### ✨ Features

- Add perfectionist configuration to ESLint setup ([1b1de73](https://github.com/w5s/project-config/commit/1b1de73)) 
- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 
- Handle files as function callback ([728cbe9](https://github.com/w5s/project-config/commit/728cbe9)) 
- Restructure defineConfig options to include plugins and rules ([98846a5](https://github.com/w5s/project-config/commit/98846a5)) 

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5)) 
- Fix frontmatter linting ([3f7d93f](https://github.com/w5s/project-config/commit/3f7d93f))

**Note:** Version bump only for package @w5s/eslint-config

# [3.11.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.11.0) (2026-06-26)

### ✨ Features

- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

# [3.10.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.10.0) (2026-06-26)

### ✨ Features

- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

# [3.9.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.9.0) (2026-06-26)

### ✨ Features

- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

# [3.8.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.8.0) (2026-06-22)

### ✨ Features

- Add react configuration ([f3bfb13](https://github.com/w5s/project-config/commit/f3bfb13)) 

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](https://github.com/w5s/project-config/commit/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

## [3.7.3](github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.7.3) (2026-06-15)

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](github.com/w5s/project-config/commits/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

## [3.7.2](github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.1...@w5s/eslint-config@3.7.2) (2026-06-12)

### 🐛 Bug Fixes

- Fix file patterns for tsconfig and package JSON sorting rules ([92ca4a5](github.com/w5s/project-config/commits/92ca4a5))

**Note:** Version bump only for package @w5s/eslint-config

## [3.7.1](github.com/w5s/project-config/compare/@w5s/eslint-config@3.7.0...@w5s/eslint-config@3.7.1) (2026-06-12)

**Note:** Version bump only for package @w5s/eslint-config

# [3.7.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.5...@w5s/eslint-config@3.7.0) (2026-06-11)

### ✨ Features

- Add Next.js ESLint plugin ([ef52e94](github.com/w5s/project-config/commits/ef52e94)) 
- Add recommended parameter to es and imports configuration ([62617c1](github.com/w5s/project-config/commits/62617c1)) 
- Enable e18e in ESLint configuration ([01cdd58](github.com/w5s/project-config/commits/01cdd58)) 
- Integrate @w5s/eslint-config-ignore for improved ignore handling ([98a3c5c](github.com/w5s/project-config/commits/98a3c5c)) 

### 🐛 Bug Fixes

- Handle correctly recommended option to ESLint configurations for improved rule management ([886e685](github.com/w5s/project-config/commits/886e685)) 
- Update published files ([d912242](github.com/w5s/project-config/commits/d912242))

**Note:** Version bump only for package @w5s/eslint-config

# [3.6.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.5...@w5s/eslint-config@3.6.0) (2026-06-05)

### ✨ Features

- Integrate @w5s/eslint-config-ignore for improved ignore handling ([98a3c5c](github.com/w5s/project-config/commits/98a3c5c)) 

### 🐛 Bug Fixes

- Update published files ([d912242](github.com/w5s/project-config/commits/d912242))

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.6](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.5...@w5s/eslint-config@3.5.6) (2026-06-03)

### 🐛 Bug Fixes

- Update published files ([d912242](github.com/w5s/project-config/commits/d912242))

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.5](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.4...@w5s/eslint-config@3.5.5) (2026-06-02)

### 🐛 Bug Fixes

- Disable 'node/no-sync' rule due to typing issues in JS files ([626a1d2](github.com/w5s/project-config/commits/626a1d2)) 
- Update source maps ([8261787](github.com/w5s/project-config/commits/8261787))

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.4](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.3...@w5s/eslint-config@3.5.4) (2026-05-11)

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.3](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.0...@w5s/eslint-config@3.5.3) (2026-03-09)

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.2](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.0...@w5s/eslint-config@3.5.2) (2026-03-07)

**Note:** Version bump only for package @w5s/eslint-config

## [3.5.1](github.com/w5s/project-config/compare/@w5s/eslint-config@3.5.0...@w5s/eslint-config@3.5.1) (2026-03-07)

**Note:** Version bump only for package @w5s/eslint-config

# [3.5.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.4.0...@w5s/eslint-config@3.5.0) (2026-03-07)

### ✨ Features

- Add markdown eslint ([416a591](github.com/w5s/project-config/commits/416a591)) 
- Add meta information for each packages ([de43d8e](github.com/w5s/project-config/commits/de43d8e)) 

### 🐛 Bug Fixes

- Fix glob matching for jsdoc and unicorn ([9b12b22](github.com/w5s/project-config/commits/9b12b22))

**Note:** Version bump only for package @w5s/eslint-config

# [3.4.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.3.4...@w5s/eslint-config@3.4.0) (2026-03-02)

### ✨ Features

- Improve support for yml v3 ([f36e08c](github.com/w5s/project-config/commits/f36e08c)) 

### 🐛 Bug Fixes

- Update type definitions ([ff0fa4e](github.com/w5s/project-config/commits/ff0fa4e))

**Note:** Version bump only for package @w5s/eslint-config

## [3.3.4](github.com/w5s/project-config/compare/@w5s/eslint-config@3.3.3...@w5s/eslint-config@3.3.4) (2026-02-19)

**Note:** Version bump only for package @w5s/eslint-config

## [3.3.3](github.com/w5s/project-config/compare/@w5s/eslint-config@3.3.2...@w5s/eslint-config@3.3.3) (2026-02-19)

### 🐛 Bug Fixes

- Fix deps compatibility ([f09e6ab](github.com/w5s/project-config/commits/f09e6ab))

**Note:** Version bump only for package @w5s/eslint-config

## [3.3.2](github.com/w5s/project-config/compare/@w5s/eslint-config@3.3.1...@w5s/eslint-config@3.3.2) (2026-02-19)

### 🐛 Bug Fixes

- Adjust jsdoc rules ([b537839](github.com/w5s/project-config/commits/b537839)) 
- Fix import rules ([2856742](github.com/w5s/project-config/commits/2856742))

**Note:** Version bump only for package @w5s/eslint-config

## [3.3.1](github.com/w5s/project-config/compare/@w5s/eslint-config@3.3.0...@w5s/eslint-config@3.3.1) (2026-02-16)

### 🐛 Bug Fixes

- Improve compatibility between typescript and js ([300819f](github.com/w5s/project-config/commits/300819f))

**Note:** Version bump only for package @w5s/eslint-config

# [3.3.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.2.1...@w5s/eslint-config@3.3.0) (2026-02-16)

### ✨ Features

- Improve typing ([f97ffc4](github.com/w5s/project-config/commits/f97ffc4))

**Note:** Version bump only for package @w5s/eslint-config

## [3.2.1](github.com/w5s/project-config/compare/@w5s/eslint-config@3.2.0...@w5s/eslint-config@3.2.1) (2026-01-25)

**Note:** Version bump only for package @w5s/eslint-config

# [3.2.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.1.0...@w5s/eslint-config@3.2.0) (2025-11-23)

### ✨ Features

- Add ES6 and strict rules to ESLint configuration ([17dba9a](github.com/w5s/project-config/commits/17dba9a))

**Note:** Version bump only for package @w5s/eslint-config

# [3.1.0](github.com/w5s/project-config/compare/@w5s/eslint-config@3.0.2...@w5s/eslint-config@3.1.0) (2025-10-27)

### ✨ Features

- Enhance ESLint configuration with new rules and stylistic adjustments ([44d4bf3](github.com/w5s/project-config/commits/44d4bf3))

**Note:** Version bump only for package @w5s/eslint-config

## [3.0.2](github.com/w5s/project-config/compare/@w5s/eslint-config@3.0.1...@w5s/eslint-config@3.0.2) (2025-10-22)

### 🐛 Bug Fixes

-  Export type definitions from type.js required for using defineConfig ([140397f](github.com/w5s/project-config/commits/140397f))

**Note:** Version bump only for package @w5s/eslint-config

## [3.0.1](github.com/w5s/project-config/compare/@w5s/eslint-config@3.0.0...@w5s/eslint-config@3.0.1) (2025-10-21)

**Note:** Version bump only for package @w5s/eslint-config

# [3.0.0](github.com/w5s/project-config/compare/@w5s/eslint-config@2.4.5...@w5s/eslint-config@3.0.0) (2025-10-21)

### 🎫 Chores

- Upgrade eslint v9 peer deps ([640db8b](github.com/w5s/project-config/commits/640db8b)) 

### 💥 BREAKING CHANGES

* This commit upgrades ESLint to version 9, which may introduce breaking changes

## [2.4.5](github.com/w5s/project-config/compare/@w5s/eslint-config@2.4.4...@w5s/eslint-config@2.4.5) (2025-09-21)

**Note:** Version bump only for package @w5s/eslint-config

## [2.4.4](github.com/w5s/project-config/compare/@w5s/eslint-config@2.4.3...@w5s/eslint-config@2.4.4) (2025-06-26)

**Note:** Version bump only for package @w5s/eslint-config

## <small>2.4.3 (2025-04-01)</small>

* 🔖 Publish ([3f7abf9](https://github.com/w5s/project-config/commit/3f7abf9))
* 🔨 Upgrade dependency @types/react to v19.0.11 ([ae94446](https://github.com/w5s/project-config/commit/ae94446))
* 🔨 Upgrade dependency @types/react to v19.0.12 ([4d1501c](https://github.com/w5s/project-config/commit/4d1501c))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.25.0 ([acecade](https://github.com/w5s/project-config/commit/acecade))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.26.0 ([a256f3c](https://github.com/w5s/project-config/commit/a256f3c))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.26.1 ([4bfe2b9](https://github.com/w5s/project-config/commit/4bfe2b9))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.27.0 ([07d546a](https://github.com/w5s/project-config/commit/07d546a))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.28.0 ([6cf9bec](https://github.com/w5s/project-config/commit/6cf9bec))
* 🔨 Upgrade dependency @typescript-eslint/parser to v8.29.0 ([29c620b](https://github.com/w5s/project-config/commit/29c620b))
* 🔨 Upgrade dependency eslint-config-prettier to v10.0.2 ([bb2a2e7](https://github.com/w5s/project-config/commit/bb2a2e7))
* 🔨 Upgrade dependency eslint-config-prettier to v10.0.3 ([25e552e](https://github.com/w5s/project-config/commit/25e552e))
* 🔨 Upgrade dependency eslint-config-prettier to v10.1.1 ([48185a5](https://github.com/w5s/project-config/commit/48185a5))
* 🔨 Upgrade dependency prettier to v3.5.2 ([2413f79](https://github.com/w5s/project-config/commit/2413f79))
* 🔨 Upgrade dependency prettier to v3.5.3 ([db7a9c6](https://github.com/w5s/project-config/commit/db7a9c6))
* 🔨 Upgrade dependency react to v19.1.0 ([ca87b73](https://github.com/w5s/project-config/commit/ca87b73))
* 🔨 Upgrade dependency vite to v6.2.0 ([33e259e](https://github.com/w5s/project-config/commit/33e259e))
* 🔨 Upgrade dependency vite to v6.2.1 ([c1e55d0](https://github.com/w5s/project-config/commit/c1e55d0))
* 🔨 Upgrade dependency vite to v6.2.2 ([e6cce24](https://github.com/w5s/project-config/commit/e6cce24))
* 🔨 Upgrade dependency vite to v6.2.3 ([38a83fe](https://github.com/w5s/project-config/commit/38a83fe))
* 🔨 Upgrade dependency vite to v6.2.4 [SECURITY] ([4b265dc](https://github.com/w5s/project-config/commit/4b265dc))
* 🔨 Upgrade dependency vitest to v3.0.7 ([f890e55](https://github.com/w5s/project-config/commit/f890e55))
* 🔨 Upgrade dependency vitest to v3.0.8 ([46e1d95](https://github.com/w5s/project-config/commit/46e1d95))
* 🔨 Upgrade dependency vitest to v3.0.9 ([c5e7f07](https://github.com/w5s/project-config/commit/c5e7f07))
* 🔨 Upgrade dependency vitest to v3.1.1 ([85ca45c](https://github.com/w5s/project-config/commit/85ca45c))

## [2.4.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.4.1...@w5s/eslint-config@2.4.2) (2025-02-27)

**Note:** Version bump only for package @w5s/eslint-config

## [2.4.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.4.0...@w5s/eslint-config@2.4.1) (2025-02-19)

### 🐛 Bug Fixes

- Add .git/ to ignore files ([f661a0d](https://github.com/w5s/project-config/commit/f661a0d))

**Note:** Version bump only for package @w5s/eslint-config

# [2.4.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.3.1...@w5s/eslint-config@2.4.0) (2025-01-10)

### ✨ Features

- Disable n/no-sync in tests ([d8fc742](https://github.com/w5s/project-config/commit/d8fc742))

**Note:** Version bump only for package @w5s/eslint-config

## [2.3.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.3.0...@w5s/eslint-config@2.3.1) (2025-01-08)

### 🐛 Bug Fixes

- Disable n/prefer-global/process ([4d43c96](https://github.com/w5s/project-config/commit/4d43c96))

**Note:** Version bump only for package @w5s/eslint-config

# [2.3.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.6...@w5s/eslint-config@2.3.0) (2025-01-08)

### ✨ Features

- Add eslint-plugin-n plugin ([754d716](https://github.com/w5s/project-config/commit/754d716))

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.6](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.5...@w5s/eslint-config@2.2.6) (2024-12-20)

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.5](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.4...@w5s/eslint-config@2.2.5) (2024-12-09)

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.4](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.3...@w5s/eslint-config@2.2.4) (2024-12-01)

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.3](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.2...@w5s/eslint-config@2.2.3) (2024-10-21)

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.1...@w5s/eslint-config@2.2.2) (2024-10-02)

**Note:** Version bump only for package @w5s/eslint-config

## [2.2.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.2.0...@w5s/eslint-config@2.2.1) (2024-10-02)

**Note:** Version bump only for package @w5s/eslint-config

# [2.2.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.1.2...@w5s/eslint-config@2.2.0) (2024-09-26)

### ✨ Features

- Disable unicorn/throw-new-error ([535d6d6](https://github.com/w5s/project-config/commit/535d6d6))

**Note:** Version bump only for package @w5s/eslint-config

## [2.1.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.1.1...@w5s/eslint-config@2.1.2) (2024-09-26)

**Note:** Version bump only for package @w5s/eslint-config

## [2.1.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.1.0...@w5s/eslint-config@2.1.1) (2024-09-25)

### 🐛 Bug Fixes

- Disable no-default-export for definition files ([824ab31](https://github.com/w5s/project-config/commit/824ab31))

**Note:** Version bump only for package @w5s/eslint-config

# [2.1.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.31...@w5s/eslint-config@2.1.0) (2024-09-24)

### ✨ Features

- Disable import/no-default-export only for config files ([3afae4b](https://github.com/w5s/project-config/commit/3afae4b))
- Enable import/no-default-export ([9244ce6](https://github.com/w5s/project-config/commit/9244ce6))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.31](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.30...@w5s/eslint-config@2.0.31) (2024-09-12)

**Note:** Version bump only for package @w5s/eslint-config

## <small>2.0.30 (2024-09-10)</small>

- ⬆️ Upgrade dependency @types/react to v18.3.5 ([bfda127](https://github.com/w5s/project-config/commit/bfda127))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v8.4.0 ([d16a5b4](https://github.com/w5s/project-config/commit/d16a5b4))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v8.5.0 ([66a9278](https://github.com/w5s/project-config/commit/66a9278))
- ⬆️ Upgrade dependency vite to v5.4.3 ([0883118](https://github.com/w5s/project-config/commit/0883118))

## <small>2.0.29 (2024-08-28)</small>

- 👷 Fix prepare script ([d9bc44f](https://github.com/w5s/project-config/commit/d9bc44f))

## <small>2.0.28 (2024-08-28)</small>

- ✨ Replace concurrently with npm-run-all2 ([c3276cc](https://github.com/w5s/project-config/commit/c3276cc))
- ⬆️ Upgrade dependency @types/eslint to v8.56.12 ([6fb8a82](https://github.com/w5s/project-config/commit/6fb8a82))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v8.3.0 ([d0d8aeb](https://github.com/w5s/project-config/commit/d0d8aeb))

## <small>2.0.27 (2024-08-24)</small>

- ⬆️ Upgrade dependency @types/react to v18.3.4 ([59dffaa](https://github.com/w5s/project-config/commit/59dffaa))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v8.1.0 ([18c537d](https://github.com/w5s/project-config/commit/18c537d))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v8.2.0 ([025a6de](https://github.com/w5s/project-config/commit/025a6de))
- ⬆️ Upgrade dependency eslint-plugin-jsdoc to v50 ([cbd9913](https://github.com/w5s/project-config/commit/cbd9913))
- ⬆️ Upgrade dependency vite to v5.4.1 ([d0c58bc](https://github.com/w5s/project-config/commit/d0c58bc))
- ⬆️ Upgrade dependency vite to v5.4.2 ([1ddda2e](https://github.com/w5s/project-config/commit/1ddda2e))
- 🔧 Nettoie outDir car n'est plus nécessaire ([b42fdea](https://github.com/w5s/project-config/commit/b42fdea))

## [2.0.26](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.25...@w5s/eslint-config@2.0.26) (2024-08-07)

### 🐛 Bug Fixes

- Disable @typescript-eslint/no-empty-object-type ([10e70d5](https://github.com/w5s/project-config/commit/10e70d5))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.25](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.24...@w5s/eslint-config@2.0.25) (2024-08-05)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.24](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.23...@w5s/eslint-config@2.0.24) (2024-07-25)

### 🐛 Bug Fixes

- Fix config matcher ([9df71a8](https://github.com/w5s/project-config/commit/9df71a8))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.23](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.22...@w5s/eslint-config@2.0.23) (2024-07-24)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.22](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.21...@w5s/eslint-config@2.0.22) (2024-07-16)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.21](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.20...@w5s/eslint-config@2.0.21) (2024-06-23)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.20](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.19...@w5s/eslint-config@2.0.20) (2024-06-04)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.19](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.18...@w5s/eslint-config@2.0.19) (2024-05-24)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.18](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.17...@w5s/eslint-config@2.0.18) (2024-05-21)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.17](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.16...@w5s/eslint-config@2.0.17) (2024-05-12)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.16](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.15...@w5s/eslint-config@2.0.16) (2024-05-06)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.15](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.14...@w5s/eslint-config@2.0.15) (2024-03-31)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.14](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.13...@w5s/eslint-config@2.0.14) (2024-03-28)

### 🐛 Bug Fixes

- Revert npm-run-all ([dc61870](https://github.com/w5s/project-config/commit/dc61870))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.13](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.12...@w5s/eslint-config@2.0.13) (2024-03-28)

### 🐛 Bug Fixes

- Fix npm-run-all ([f510b1b](https://github.com/w5s/project-config/commit/f510b1b))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.12](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.11...@w5s/eslint-config@2.0.12) (2024-03-28)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.11](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.10...@w5s/eslint-config@2.0.11) (2024-03-24)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.10](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.9...@w5s/eslint-config@2.0.10) (2024-03-15)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.9](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.8...@w5s/eslint-config@2.0.9) (2024-02-27)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.8](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.7...@w5s/eslint-config@2.0.8) (2024-01-02)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.7](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.6...@w5s/eslint-config@2.0.7) (2023-12-27)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.6](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.5...@w5s/eslint-config@2.0.6) (2023-12-15)

### 🐛 Bug Fixes

- Add missing cjs, cts, mjs, mts extensions ([8e61a9d](https://github.com/w5s/project-config/commit/8e61a9d))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.5](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.4...@w5s/eslint-config@2.0.5) (2023-11-24)

### 🐛 Bug Fixes

- Disable yml/no-empty-mapping-value for docker-compose files ([784db45](https://github.com/w5s/project-config/commit/784db45))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.4](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.3...@w5s/eslint-config@2.0.4) (2023-11-22)

### 🐛 Bug Fixes

- Ignore docusaurus files ([e3b8041](https://github.com/w5s/project-config/commit/e3b8041))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.3](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.2...@w5s/eslint-config@2.0.3) (2023-10-27)

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.1...@w5s/eslint-config@2.0.2) (2023-10-24)

### 🐛 Bug Fixes

- Fix compatibility with plopfile ([575b7ad](https://github.com/w5s/project-config/commit/575b7ad))

**Note:** Version bump only for package @w5s/eslint-config

## [2.0.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@2.0.0...@w5s/eslint-config@2.0.1) (2023-10-15)

**Note:** Version bump only for package @w5s/eslint-config

# [2.0.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.5...@w5s/eslint-config@2.0.0) (2023-10-13)

### 🎫 Chores

- Drop support for NodeJS 16 ([1e7b464](https://github.com/w5s/project-config/commit/1e7b464))

### 💥 BREAKING CHANGES

- NodeJS 16 or lower could not work with this configuration

## [1.4.5](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.4...@w5s/eslint-config@1.4.5) (2023-10-09)

**Note:** Version bump only for package @w5s/eslint-config

## [1.4.4](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.3...@w5s/eslint-config@1.4.4) (2023-10-04)

**Note:** Version bump only for package @w5s/eslint-config

## [1.4.3](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.2...@w5s/eslint-config@1.4.3) (2023-09-28)

### 🐛 Bug Fixes

- Fix dangerfile with extraneous dependencies ([b6326db](https://github.com/w5s/project-config/commit/b6326db))

**Note:** Version bump only for package @w5s/eslint-config

## [1.4.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.1...@w5s/eslint-config@1.4.2) (2023-08-29)

### 🐛 Bug Fixes

- Ignore temporary vite files ([f5a7226](https://github.com/w5s/project-config/commit/f5a7226))

**Note:** Version bump only for package @w5s/eslint-config

## [1.4.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.4.0...@w5s/eslint-config@1.4.1) (2023-08-25)

### 🐛 Bug Fixes

- Disable class-methods-use-this ([88e68ad](https://github.com/w5s/project-config/commit/88e68ad))

**Note:** Version bump only for package @w5s/eslint-config

# [1.4.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.3.1...@w5s/eslint-config@1.4.0) (2023-08-08)

### ✨ Features

- Enable import/extensions for ts ([d81bf42](https://github.com/w5s/project-config/commit/d81bf42))

**Note:** Version bump only for package @w5s/eslint-config

## [1.3.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.3.0...@w5s/eslint-config@1.3.1) (2023-08-01)

**Note:** Version bump only for package @w5s/eslint-config

# [1.3.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.2.1...@w5s/eslint-config@1.3.0) (2023-08-01)

### ✨ Features

- Add Project.extensionsToGlob ([da375fb](https://github.com/w5s/project-config/commit/da375fb))
- Add Project.extensionsToMatcher function ([5974834](https://github.com/w5s/project-config/commit/5974834))
- Add Project.ignored() function ([3d8b69c](https://github.com/w5s/project-config/commit/3d8b69c))
- Add Project.sourceExtensions function ([f49e9ab](https://github.com/w5s/project-config/commit/f49e9ab))

**Note:** Version bump only for package @w5s/eslint-config

## [1.2.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.2.0...@w5s/eslint-config@1.2.1) (2023-07-28)

**Note:** Version bump only for package @w5s/eslint-config

# [1.2.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.1.2...@w5s/eslint-config@1.2.0) (2023-07-28)

### ✨ Features

- Add Project.ecmaVersion function ([94884f4](https://github.com/w5s/project-config/commit/94884f4))
- Ignore vendors and minified files ([e5249f6](https://github.com/w5s/project-config/commit/e5249f6))

## [1.1.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.1.1...@w5s/eslint-config@1.1.2) (2023-07-12)

**Note:** Version bump only for package @w5s/eslint-config

## [1.1.1](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.1.0...@w5s/eslint-config@1.1.1) (2023-07-04)

### 🐛 Bug Fixes

- Include root config ([8c0a1de](https://github.com/w5s/project-config/commit/8c0a1de))

# [1.1.0](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.11...@w5s/eslint-config@1.1.0) (2023-07-04)

### ✨ Features

- Change lib/ to dist/ for output dir ([40b59b5](https://github.com/w5s/project-config/commit/40b59b5))

## [1.0.11](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.10...@w5s/eslint-config@1.0.11) (2023-05-31)

**Note:** Version bump only for package @w5s/eslint-config

## [1.0.10](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.9...@w5s/eslint-config@1.0.10) (2023-05-11)

**Note:** Version bump only for package @w5s/eslint-config

## [1.0.9](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.8...@w5s/eslint-config@1.0.9) (2023-05-10)

### ✨ Features

- Add common git ignore for mobile apps ([9e208a2](https://github.com/w5s/project-config/commit/9e208a2))

## [1.0.8](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.7...@w5s/eslint-config@1.0.8) (2023-05-10)

### ✨ Features

- Upgrade eslint-plugin-jsdoc v44.1.0 ([99498d0](https://github.com/w5s/project-config/commit/99498d0))

### 🐛 Bug Fixes

- Fix ESLint jsdoc/tag-lines rule ([7d93807](https://github.com/w5s/project-config/commit/7d93807))

## [1.0.7](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.6...@w5s/eslint-config@1.0.7) (2023-05-09)

### 🐛 Bug Fixes

- Fix missing \_rule.js error ([377ecc0](https://github.com/w5s/project-config/commit/377ecc0))

## [1.0.6](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.5...@w5s/eslint-config@1.0.6) (2023-05-09)

### ♻ Code Refactoring

- Move fixme method ([5ba0360](https://github.com/w5s/project-config/commit/5ba0360))

### 🎫 Chores

- Upgrade dependency @types/react to v18.0.38 ([adf262c](https://github.com/w5s/project-config/commit/adf262c)) _Upgrade dependency @types/react to v18.2.0 ([cbe20fd](https://github.com/w5s/project-config/commit/cbe20fd))_ Upgrade dependency @types/react to v18.2.1 ([f6fd21e](https://github.com/w5s/project-config/commit/f6fd21e)) _Upgrade dependency @types/react to v18.2.2 ([d49cfc7](https://github.com/w5s/project-config/commit/d49cfc7))_ Upgrade dependency @types/react to v18.2.5 ([6381ad8](https://github.com/w5s/project-config/commit/6381ad8)) _Upgrade dependency @types/react to v18.2.6 ([2d183bd](https://github.com/w5s/project-config/commit/2d183bd))_ Upgrade dependency @typescript-eslint/parser to v5.59.1 ([0970d2f](https://github.com/w5s/project-config/commit/0970d2f)) _Upgrade dependency @typescript-eslint/parser to v5.59.2 ([36f4694](https://github.com/w5s/project-config/commit/36f4694))_ Upgrade dependency @typescript-eslint/parser to v5.59.5 ([2aa09e9](https://github.com/w5s/project-config/commit/2aa09e9)) _Upgrade dependency eslint to v8.39.0 ([e8dfdcb](https://github.com/w5s/project-config/commit/e8dfdcb))_ Upgrade dependency eslint to v8.40.0 ([d20b900](https://github.com/w5s/project-config/commit/d20b900)) _Upgrade dependency eslint-plugin-jsdoc to v43 ([47a1723](https://github.com/w5s/project-config/commit/47a1723))_ Upgrade dependency prettier to v2.8.8 ([8818ec9](https://github.com/w5s/project-config/commit/8818ec9)) _Upgrade dependency vite to v4.3.1 ([1e9b626](https://github.com/w5s/project-config/commit/1e9b626))_ Upgrade dependency vite to v4.3.2 ([c12c09d](https://github.com/w5s/project-config/commit/c12c09d)) _Upgrade dependency vite to v4.3.3 ([a1cfeed](https://github.com/w5s/project-config/commit/a1cfeed))_ Upgrade dependency vite to v4.3.4 ([cc9f316](https://github.com/w5s/project-config/commit/cc9f316)) _Upgrade dependency vite to v4.3.5 ([1250063](https://github.com/w5s/project-config/commit/1250063))_ Upgrade dependency vitest to v0.31.0 ([8e59a59](https://github.com/w5s/project-config/commit/8e59a59))

## <small>1.0.5 (2023-04-19)</small>

- ⬆️ Upgrade dependency @types/eslint to v8.37.0 ([ac063e5](https://github.com/w5s/project-config/commit/ac063e5))
- ⬆️ Upgrade dependency @types/react to v18.0.29 ([1ae3e55](https://github.com/w5s/project-config/commit/1ae3e55))
- ⬆️ Upgrade dependency @types/react to v18.0.30 ([05eb1ae](https://github.com/w5s/project-config/commit/05eb1ae))
- ⬆️ Upgrade dependency @types/react to v18.0.31 ([647f2a2](https://github.com/w5s/project-config/commit/647f2a2))
- ⬆️ Upgrade dependency @types/react to v18.0.32 ([21fd951](https://github.com/w5s/project-config/commit/21fd951))
- ⬆️ Upgrade dependency @types/react to v18.0.33 ([eddcc5d](https://github.com/w5s/project-config/commit/eddcc5d))
- ⬆️ Upgrade dependency @types/react to v18.0.34 ([4ec30a6](https://github.com/w5s/project-config/commit/4ec30a6))
- ⬆️ Upgrade dependency @types/react to v18.0.35 ([ab888b7](https://github.com/w5s/project-config/commit/ab888b7))
- ⬆️ Upgrade dependency @types/react to v18.0.37 ([e78c78f](https://github.com/w5s/project-config/commit/e78c78f))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.57.0 ([bbed094](https://github.com/w5s/project-config/commit/bbed094))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.57.1 ([af5430e](https://github.com/w5s/project-config/commit/af5430e))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.58.0 ([b72d9e5](https://github.com/w5s/project-config/commit/b72d9e5))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.59.0 ([1be2fef](https://github.com/w5s/project-config/commit/1be2fef))
- ⬆️ Upgrade dependency eslint to v8.37.0 ([75e21f0](https://github.com/w5s/project-config/commit/75e21f0))
- ⬆️ Upgrade dependency eslint to v8.38.0 ([78634aa](https://github.com/w5s/project-config/commit/78634aa))
- ⬆️ Upgrade dependency eslint-plugin-jsdoc to v41 ([78ed2ae](https://github.com/w5s/project-config/commit/78ed2ae))
- ⬆️ Upgrade dependency prettier to v2.8.7 ([4fde99d](https://github.com/w5s/project-config/commit/4fde99d))
- ⬆️ Upgrade dependency vite to v4.2.2 ([161dd36](https://github.com/w5s/project-config/commit/161dd36))
- ⬆️ Upgrade dependency vitest to v0.29.8 ([86a4f32](https://github.com/w5s/project-config/commit/86a4f32))
- ⬆️ Upgrade dependency vitest to v0.30.0 ([6e64a08](https://github.com/w5s/project-config/commit/6e64a08))
- ⬆️ Upgrade dependency vitest to v0.30.1 ([33a376b](https://github.com/w5s/project-config/commit/33a376b))

## <small>1.0.4 (2023-03-24)</small>

- ⬆️ Upgrade dependency @types/eslint to v8.21.3 ([4d44495](https://github.com/w5s/project-config/commit/4d44495))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.56.0 ([a695b2c](https://github.com/w5s/project-config/commit/a695b2c))
- ⬆️ Upgrade dependency eslint-config-prettier to v8.8.0 ([60f53ee](https://github.com/w5s/project-config/commit/60f53ee))
- ⬆️ Upgrade dependency prettier to v2.8.6 ([7bcd2ff](https://github.com/w5s/project-config/commit/7bcd2ff))
- ⬆️ Upgrade dependency vite to v4.2.1 ([076c5b8](https://github.com/w5s/project-config/commit/076c5b8))
- ⬆️ Upgrade dependency vitest to v0.29.7 ([0b07005](https://github.com/w5s/project-config/commit/0b07005))

## <small>1.0.3 (2023-03-20)</small>

- 🐛 Disable dot-notation on jest files ([40b4629](https://github.com/w5s/project-config/commit/40b4629))

## <small>1.0.2 (2023-03-17)</small>

- ⬆️ Upgrade dependency @types/eslint to v8.21.2 ([908c9e6](https://github.com/w5s/project-config/commit/908c9e6))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.55.0 ([bb978da](https://github.com/w5s/project-config/commit/bb978da))
- ⬆️ Upgrade dependency eslint to v8.36.0 ([c916e7e](https://github.com/w5s/project-config/commit/c916e7e))
- ⬆️ Upgrade dependency eslint-plugin-unicorn to v46 ([7b15b10](https://github.com/w5s/project-config/commit/7b15b10))
- ⬆️ Upgrade dependency typescript to v5 ([aaf96b1](https://github.com/w5s/project-config/commit/aaf96b1))
- ⬆️ Upgrade dependency vite to v4.2.0 ([78b78a6](https://github.com/w5s/project-config/commit/78b78a6))
- ⬆️ Upgrade dependency vitest to v0.29.3 ([e38b3fe](https://github.com/w5s/project-config/commit/e38b3fe))
- 💚 Fix build ([a2bcea5](https://github.com/w5s/project-config/commit/a2bcea5))

## <small>1.0.1 (2023-03-09)</small>

- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.54.1 ([483f987](https://github.com/w5s/project-config/commit/483f987))
- ⬆️ Upgrade dependency eslint-config-prettier to v8.7.0 ([a211204](https://github.com/w5s/project-config/commit/a211204))

## 1.0.0 (2023-03-05)

- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.54.0 ([d4a9cf0](https://github.com/w5s/project-config/commit/d4a9cf0))
- 🔧 Improve project configuration ([3e3db6f](https://github.com/w5s/project-config/commit/3e3db6f))

## 1.0.0-alpha.55 (2023-03-01)

- 👷 Migrate to vitest ([a49676c](https://github.com/w5s/project-config/commit/a49676c))

## 1.0.0-alpha.54 (2023-02-28)

- ♻️ Exclude test in build files ([be94c3b](https://github.com/w5s/project-config/commit/be94c3b))
- ⬆️ Upgrade dependency eslint to v8.35.0 ([dfed96e](https://github.com/w5s/project-config/commit/dfed96e))

## 1.0.0-alpha.53 (2023-02-23)

- ⬆️ Upgrade dependency @types/eslint to v8.21.1 ([1c7f82b](https://github.com/w5s/project-config/commit/1c7f82b))
- ⬆️ Upgrade dependency @types/react to v18.0.28 ([fa606da](https://github.com/w5s/project-config/commit/fa606da))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.52.0 ([5187440](https://github.com/w5s/project-config/commit/5187440))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.53.0 ([37d0615](https://github.com/w5s/project-config/commit/37d0615))
- ⬆️ Upgrade dependency eslint to v8.34.0 ([a96c630](https://github.com/w5s/project-config/commit/a96c630))
- ⬆️ Upgrade dependency eslint-plugin-jsdoc to v40 ([c6f6470](https://github.com/w5s/project-config/commit/c6f6470))
- ⬆️ Upgrade dependency prettier to v2.8.4 ([8d48800](https://github.com/w5s/project-config/commit/8d48800))

## 1.0.0-alpha.52 (2023-02-10)

- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.51.0 ([ffe700a](https://github.com/w5s/project-config/commit/ffe700a))
- 👷 Rename build:src and clean:src to build:tsc and clean:tsc ([420b305](https://github.com/w5s/project-config/commit/420b305))

## 1.0.0-alpha.51 (2023-02-06)

- 🐛 Fix transitive peer dependency issue ([e4b8394](https://github.com/w5s/project-config/commit/e4b8394))

## 1.0.0-alpha.50 (2023-02-06)

- ♻️ Prefer inline comment (with sort) ([a388a34](https://github.com/w5s/project-config/commit/a388a34))
- ✏️ Fix spellcheck ([0e5ba8c](https://github.com/w5s/project-config/commit/0e5ba8c))
- ➖ Remove eslint-plug-react ([90bbdd2](https://github.com/w5s/project-config/commit/90bbdd2))
- ➖ Remove functional plugin ([e5e3bcd](https://github.com/w5s/project-config/commit/e5e3bcd))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.50.0 ([6f2bd5b](https://github.com/w5s/project-config/commit/6f2bd5b))
- ⬆️ Upgrade dependency eslint to v8.33.0 ([6b80751](https://github.com/w5s/project-config/commit/6b80751))
- 📝 Update documentation ([8cd1934](https://github.com/w5s/project-config/commit/8cd1934))
- 🔧 Configure TS with noEmit: true by default ([530dd70](https://github.com/w5s/project-config/commit/530dd70))
- 🚨 Fix linter warnings ([d7ecea5](https://github.com/w5s/project-config/commit/d7ecea5))
- 🚨 Improve sort-keys rule ([41549f3](https://github.com/w5s/project-config/commit/41549f3))

## 1.0.0-alpha.49 (2023-01-30)

- ♻️ Lazy load modules ([d015688](https://github.com/w5s/project-config/commit/d015688))
- ✨ Enable no-void allowStatement ([fa9f3dc](https://github.com/w5s/project-config/commit/fa9f3dc))
- ⬆️ Upgrade dependency @typescript-eslint/parser to v5.49.0 ([9d4fae0](https://github.com/w5s/project-config/commit/9d4fae0))
- ⬆️ Upgrade jest monorepo ([f3007ce](https://github.com/w5s/project-config/commit/f3007ce))
- 🐛 Fix extraneous dependencies errors ([09a8044](https://github.com/w5s/project-config/commit/09a8044))

# [1.0.0-alpha.48](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.47...@w5s/eslint-config@1.0.0-alpha.48) (2023-01-22)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.47](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.46...@w5s/eslint-config@1.0.0-alpha.47) (2023-01-12)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.46](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.45...@w5s/eslint-config@1.0.0-alpha.46) (2023-01-11)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.45](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.44...@w5s/eslint-config@1.0.0-alpha.45) (2023-01-09)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.44](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.43...@w5s/eslint-config@1.0.0-alpha.44) (2022-12-22)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.43](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.42...@w5s/eslint-config@1.0.0-alpha.43) (2022-12-14)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.42](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.41...@w5s/eslint-config@1.0.0-alpha.42) (2022-12-12)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.41](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.40...@w5s/eslint-config@1.0.0-alpha.41) (2022-12-12)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.40](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.39...@w5s/eslint-config@1.0.0-alpha.40) (2022-12-05)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.39](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.38...@w5s/eslint-config@1.0.0-alpha.39) (2022-11-24)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.38](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.37...@w5s/eslint-config@1.0.0-alpha.38) (2022-11-23)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.37](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.36...@w5s/eslint-config@1.0.0-alpha.37) (2022-11-23)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.36](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.35...@w5s/eslint-config@1.0.0-alpha.36) (2022-11-15)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.35](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.34...@w5s/eslint-config@1.0.0-alpha.35) (2022-11-06)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.34](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.33...@w5s/eslint-config@1.0.0-alpha.34) (2022-11-04)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.33](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.32...@w5s/eslint-config@1.0.0-alpha.33) (2022-09-23)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.32](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.31...@w5s/eslint-config@1.0.0-alpha.32) (2022-09-19)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.31](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.30...@w5s/eslint-config@1.0.0-alpha.31) (2022-09-05)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.30](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.29...@w5s/eslint-config@1.0.0-alpha.30) (2022-08-30)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.29](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.28...@w5s/eslint-config@1.0.0-alpha.29) (2022-08-29)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.28](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.27...@w5s/eslint-config@1.0.0-alpha.28) (2022-08-29)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.27](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.26...@w5s/eslint-config@1.0.0-alpha.27) (2022-08-12)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.26](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.25...@w5s/eslint-config@1.0.0-alpha.26) (2022-08-09)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.25](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.24...@w5s/eslint-config@1.0.0-alpha.25) (2022-06-28)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.24](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.23...@w5s/eslint-config@1.0.0-alpha.24) (2022-06-23)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.23](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.22...@w5s/eslint-config@1.0.0-alpha.23) (2022-06-23)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.22](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.21...@w5s/eslint-config@1.0.0-alpha.22) (2022-06-16)

### Bug Fixes

- correct require extension eslint rule ([94798d6](https://github.com/w5s/project-config/commit/94798d6579b93d92f44021f9f77971994ca5ce5e))

# [1.0.0-alpha.21](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.20...@w5s/eslint-config@1.0.0-alpha.21) (2022-06-15)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.20](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.19...@w5s/eslint-config@1.0.0-alpha.20) (2022-06-10)

### Bug Fixes

- disable promise/prefer-await-to-callbacks because of false positives ([916b5b2](https://github.com/w5s/project-config/commit/916b5b2ae021b9d49b40dc137e57697eb3047598))

# [1.0.0-alpha.19](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.18...@w5s/eslint-config@1.0.0-alpha.19) (2022-06-10)

### Bug Fixes

- disable default-case ([bb132b8](https://github.com/w5s/project-config/commit/bb132b8e1dc5e42c8d4cc1a3e1c159ae652c6b06))
- fix ts error in tests ([0ec3f27](https://github.com/w5s/project-config/commit/0ec3f278f9e1420d878d69afdf6f098fe1625361))

# [1.0.0-alpha.18](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.17...@w5s/eslint-config@1.0.0-alpha.18) (2022-06-10)

### Bug Fixes

- remove --quiet option on format ([268b0a7](https://github.com/w5s/project-config/commit/268b0a76dbd03cfa6729988472948a66e2b749c9))

### Features

- add promise plugin ([60b6273](https://github.com/w5s/project-config/commit/60b6273cd51df464b11c0c643ba5f799f3a27cc7))

# [1.0.0-alpha.17](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.16...@w5s/eslint-config@1.0.0-alpha.17) (2022-06-07)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.16](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.15...@w5s/eslint-config@1.0.0-alpha.16) (2022-06-07)

### Features

- configure spellcheck ([4be6a96](https://github.com/w5s/project-config/commit/4be6a96d6d30e1085b73c0befcab1d3fa30475ab))

# [1.0.0-alpha.15](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.14...@w5s/eslint-config@1.0.0-alpha.15) (2022-05-20)

### Bug Fixes

- correct jsdoc hyphen rule to be always added ([061bca6](https://github.com/w5s/project-config/commit/061bca6192bd82caf6f9e25cd275cc8899b7f4f4))

# [1.0.0-alpha.14](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.13...@w5s/eslint-config@1.0.0-alpha.14) (2022-05-20)

### Features

- enable jsdoc/require-hyphen-before-param-description ([f1fd7a8](https://github.com/w5s/project-config/commit/f1fd7a84f74ad76a07c65edfce0fcb8ae3ec03ef))

# [1.0.0-alpha.13](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.12...@w5s/eslint-config@1.0.0-alpha.13) (2022-05-13)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.12](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.11...@w5s/eslint-config@1.0.0-alpha.12) (2022-04-12)

**Note:** Version bump only for package @w5s/eslint-config

# [1.0.0-alpha.11](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.10...@w5s/eslint-config@1.0.0-alpha.11) (2022-03-08)

### Bug Fixes

- add missing $schema for tsconfig ([c33c7ae](https://github.com/w5s/project-config/commit/c33c7aeba405d651eba19187436724780dd90aff))
- disable unicorn/consistent-function-scoping ([39de3ef](https://github.com/w5s/project-config/commit/39de3efeef075c42d255a63938b1a50d23bdcfe2))

# [1.0.0-alpha.10](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.9...@w5s/eslint-config@1.0.0-alpha.10) (2022-03-01)

### Bug Fixes

- use typescript mode ([4855d73](https://github.com/w5s/project-config/commit/4855d7347371de23cf858ab2cf20cf514ce33663))

# [1.0.0-alpha.9](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.8...@w5s/eslint-config@1.0.0-alpha.9) (2022-02-23)

### Bug Fixes

- add ignorePatterns ([4ce424a](https://github.com/w5s/project-config/commit/4ce424adb9851c5df4a339a90f7502e72822475c))
- add ignorePatterns for json patterns ([3a9d639](https://github.com/w5s/project-config/commit/3a9d6397f5a74a691cc1fd67425efb3de131dc10))
- cleanup jest rules ([8bcbe23](https://github.com/w5s/project-config/commit/8bcbe2380654ec3093e75224cb958886509f80a9))
- cleanup jsdoc rules ([57cab06](https://github.com/w5s/project-config/commit/57cab06c5ad65932630c3f589d57fac06dddcae8))
- disable unicorn/prefer-module in jest tests ([223a45c](https://github.com/w5s/project-config/commit/223a45cc3e018158ffd32c5b3b212a5653ba5126))

# [1.0.0-alpha.8](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.7...@w5s/eslint-config@1.0.0-alpha.8) (2022-02-20)

### Bug Fixes

- disable unicorn/consistent-function-scoping and unicorn/no-useless-undefined for tests ([5f6a7eb](https://github.com/w5s/project-config/commit/5f6a7eb4687816124906a04754396717ca5d44b0))
- ignore underscore case arguments ([c79fd34](https://github.com/w5s/project-config/commit/c79fd34f5d8fd2e91f5c6ad61436e41bb09378c4))

# [1.0.0-alpha.7](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.6...@w5s/eslint-config@1.0.0-alpha.7) (2022-02-20)

### Bug Fixes

- correct missing "s" and disable no-unused-expressions for typescript ([d5358f2](https://github.com/w5s/project-config/commit/d5358f2b039643c1c455cbf893b4b56bdff93c28))
- correct no-use-before-define options ([73534fa](https://github.com/w5s/project-config/commit/73534fac53a1296be100d2f843ff0d3fa07efa53))
- disable no-underscore-dangle rule ([5205ec1](https://github.com/w5s/project-config/commit/5205ec1bc078a249f5171256ba73dc4cd6ac79c3))
- disable unicorn/no-array-callback-reference ([654d827](https://github.com/w5s/project-config/commit/654d8277384af12306433d5faf6c4aaf68ddf91d))
- disable unicorn/no-array-method-this-argument ([784be96](https://github.com/w5s/project-config/commit/784be9629b8b4e22212ed77c0c25e19f4fb70092))
- disable unicorn/no-array-reduce rule ([4496b8b](https://github.com/w5s/project-config/commit/4496b8b049a0aad18f3ac1931581d4c9cf9441fd))

# [1.0.0-alpha.6](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.5...@w5s/eslint-config@1.0.0-alpha.6) (2022-02-19)

### Bug Fixes

- allow for-of and remove for restricted syntax ([f8a3ae9](https://github.com/w5s/project-config/commit/f8a3ae97a4e1a50713e2e61a0d48f2633a2af3dd))
- allow no-param-reassign for props ([e9fef46](https://github.com/w5s/project-config/commit/e9fef462e5b3b2d6b7f6236e228253af5c767406))

# [1.0.0-alpha.5](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.4...@w5s/eslint-config@1.0.0-alpha.5) (2022-02-18)

### Features

- add support for yarn berry ([2b77669](https://github.com/w5s/project-config/commit/2b77669a29316825a38470c80a48aff8ab068f7f))

# [1.0.0-alpha.4](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.3...@w5s/eslint-config@1.0.0-alpha.4) (2022-02-16)

### Features

- improve typescript eslint configuration ([efc6f1c](https://github.com/w5s/project-config/commit/efc6f1cef876e8fc5d4d1d1b94ca90a6805fbbbf))
- use airbnb settings for import plugin ([08dfc10](https://github.com/w5s/project-config/commit/08dfc105bce3ab09f0cbe0081c02c41a26692f4a))

# [1.0.0-alpha.3](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.2...@w5s/eslint-config@1.0.0-alpha.3) (2022-02-15)

### Features

- use airbnb-base as default presets ([e499fc1](https://github.com/w5s/project-config/commit/e499fc115023571e749072db33d774b443b68bb7))

# [1.0.0-alpha.2](https://github.com/w5s/project-config/compare/@w5s/eslint-config@1.0.0-alpha.1...@w5s/eslint-config@1.0.0-alpha.2) (2022-02-15)

### Features

- improve arrow-body-style configuration ([a4ee8a9](https://github.com/w5s/project-config/commit/a4ee8a9f3912285b45287afc4ccae2fa57431c6a))
- improve prefer-arrow-callback support ([644b45c](https://github.com/w5s/project-config/commit/644b45c0422355cd8767cfd0231b09b694b879ea))

# 1.0.0-alpha.1 (2022-02-12)

### Bug Fixes

- disable import/no-unassigned-import ([63ee10d](https://github.com/w5s/project-config/commit/63ee10d2f014d8372cb129277f15f87e049d0dfa))
- disable some unicorn unsafe rules ([952775b](https://github.com/w5s/project-config/commit/952775b1b5e20f2ec3183c83270ef114db10f5f3))
- make node configuration loose ([22f81c4](https://github.com/w5s/project-config/commit/22f81c4eecc79a53bed76f88344950d2e9df3975))
- remove eslint-config-filenames ([f40fe0b](https://github.com/w5s/project-config/commit/f40fe0be6d80fa98e03b85869da26ae34d71a2bc))
- remove eslint-plugin-promise ([66b49a2](https://github.com/w5s/project-config/commit/66b49a222d7fa6ab43ef5148dfbe65559298e11c))

### Features

- add eslint-config package ([027aed3](https://github.com/w5s/project-config/commit/027aed3fc737b550f8874474c92a4b8a11d07522))
