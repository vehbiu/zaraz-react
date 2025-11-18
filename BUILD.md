# Build Guide

This guide covers how to build and test the `@zaraz/react` library.

## Prerequisites

- [Bun](https://bun.sh) v1.0 or higher (recommended)
- Node.js 18+ (if not using Bun)
- Git

## Installation

Install all dependencies:

```bash
bun install
# or with npm
npm install
```

## Building the Library

Build the library for distribution:

```bash
bun run build
```

This will:
- Compile TypeScript to JavaScript
- Generate type declarations (.d.ts files)
- Create both ESM (.mjs) and CommonJS (.js) bundles
- Output to the `dist/` directory
- Minify and optimize the code
- Generate source maps

### Watch Mode

For development, you can run the build in watch mode:

```bash
bun run dev
```

This will rebuild automatically whenever source files change.

## Running Tests

Run all tests:

```bash
bun run test
# or
bun test
```

Run tests in watch mode:

```bash
bun run test:watch
```

Run tests with coverage:

```bash
bun run test:coverage
```

## Code Quality

### Linting

Check for linting errors:

```bash
bun run lint
```

Auto-fix linting errors:

```bash
bun run lint:fix
```

### Formatting

Format code with Prettier:

```bash
bun run format
```

Check formatting without modifying files:

```bash
bun run format:check
```

### Type Checking

Run TypeScript type checking:

```bash
bun run type-check
```

## Common Commands Cheatsheet

| Command | Description |
|---------|-------------|
| `bun install` | Install dependencies |
| `bun run build` | Build the library |
| `bun run dev` | Build in watch mode |
| `bun run test` or `bun test` | Run tests |
| `bun run lint` | Check code quality |
| `bun run format` | Format code |
| `bun run type-check` | Check TypeScript types |

## Build Troubleshooting

### Issue: Tests fail with "window is not defined"

**Solution**: Make sure happy-dom is properly installed and the vitest config is set up correctly. The test environment should be configured as `environment: 'happy-dom'` in `vitest.config.ts`.

### Issue: Build fails with module errors

**Solution**:
1. Delete `node_modules` and `bun.lockb`
2. Run `bun install` again
3. Try the build again

### Issue: "bun build" returns error about missing entrypoints

**Solution**: Use `bun run build` instead of `bun build`. The former runs the npm script which uses tsup, while the latter is Bun's native bundler which requires different configuration.

## Output Structure

After building, the `dist/` folder will contain:

```
dist/
├── index.js          # CommonJS bundle
├── index.js.map      # CJS source map
├── index.mjs         # ESM bundle
├── index.mjs.map     # ESM source map
├── index.d.ts        # TypeScript declarations (CJS)
└── index.d.mts       # TypeScript declarations (ESM)
```

## Pre-publish Checklist

Before publishing to npm, the `prepublishOnly` script will automatically:

1. ✅ Build the library
2. ✅ Run linting
3. ✅ Run type checking
4. ✅ Run all tests

This ensures only quality code is published.

## Environment-Specific Notes

### Windows

All commands work the same on Windows. If using PowerShell, the commands are identical.

### Linux/macOS

All commands work as documented.

### CI/CD

For continuous integration, use:

```bash
bun install --frozen-lockfile
bun run build
bun run test
bun run lint
```

## Getting Help

- Check the main [README.md](./README.md) for usage documentation
- See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines
- Open an issue on GitHub for build-related problems
