# Code Formatting Guide

This project uses **Prettier** for code formatting and **ESLint** for code quality, integrated together for a seamless development experience.

## Available Scripts

### Linting

```bash
# Check for linting errors
npm run lint

# Auto-fix linting errors
npm run lint:fix
```

### Formatting

```bash
# Format all files
npm run format

# Check if files are formatted (without fixing)
npm run format:check
```

## IDE Integration

### VS Code

Install these extensions:

- **ESLint** (`dbaeumer.vscode-eslint`)
- **Prettier - Code formatter** (`esbenp.prettier-vscode`)

Add to your `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### WebStorm / IntelliJ IDEA

1. Go to **Settings** → **Languages & Frameworks** → **JavaScript** → **Prettier**
2. Set **Prettier package**: `{project-root}/node_modules/prettier`
3. Check **On save** and **On code reformat**
4. Go to **Settings** → **Languages & Frameworks** → **JavaScript** → **Code Quality Tools** → **ESLint**
5. Select **Automatic ESLint configuration**
6. Check **Run eslint --fix on save**

## Configuration Files

- **`.prettierrc`** - Prettier configuration
- **`.prettierignore`** - Files to ignore during formatting
- **`eslint.config.mjs`** - ESLint configuration with Prettier integration

## Prettier Rules

The project uses these formatting rules:

- **Semi-colons**: Required
- **Quotes**: Double quotes
- **Tab Width**: 2 spaces
- **Trailing Commas**: ES5 style
- **Bracket Spacing**: Enabled

## Pre-commit Hook (Optional)

To automatically format files before committing, you can set up Husky:

```bash
npm install --save-dev husky lint-staged
npx husky init
```

Add to `package.json`:

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,css,scss,md}": ["prettier --write"]
  }
}
```

Add to `.husky/pre-commit`:

```bash
npx lint-staged
```

## Troubleshooting

### Prettier and ESLint conflicts

If you encounter conflicts, the Prettier rules will take precedence as we use `eslint-config-prettier` to disable conflicting ESLint rules.

### Files not being formatted

Check if the file is listed in `.prettierignore`. Common ignored directories:

- `node_modules/`
- `.next/`
- `out/`
- `build/`

### Format on save not working

1. Ensure the Prettier extension is installed
2. Check that `editor.formatOnSave` is `true` in VS Code settings
3. Restart your IDE
