# Contributing to @zaraz/react

Thank you for your interest in contributing to @zaraz/react!

## Development Setup

1. Fork and clone the repository:

```bash
git clone https://github.com/vehbiu/zaraz-react.git
cd zaraz-react
```

2. Install dependencies using Bun:

```bash
bun install
```

3. Run the build:

```bash
bun run build
```

4. Run tests:

```bash
bun run test
```

## Project Structure

```
zaraz-react/
├── src/                     # Source code
│   ├── index.ts             # Main exports
│   ├── types.ts             # TypeScript type definitions
│   ├── ZarazProvider.tsx    # Context provider
│   ├── useZaraz.ts          # Main hook
│   ├── useZarazEcommerce.ts # E-commerce hook
│   ├── utils.ts             # Utility functions
│   └── constants.ts         # Constants
├── tests/                   # Test files
├── examples/                # Example applications
│   └── nextjs/              # Next.js example
└── dist/                    # Built files (generated)
```

## Development Workflow

1. Create a new branch for your feature:

```bash
git checkout -b feature/your-feature-name
```

2. Make your changes and ensure:
   - Code passes linting: `bun run lint`
   - Code is formatted: `bun run format`
   - Types are correct: `bun run type-check`
   - Tests pass: `bun run test`

3. Build the library:

```bash
bun run build
```

4. Commit your changes following conventional commits:

```bash
git commit -m "feat: add new feature"
git commit -m "fix: resolve issue"
git commit -m "docs: update documentation"
```

5. Push to your fork and create a pull request.

## Code Style

- Use TypeScript for all new code
- Follow the existing code style (enforced by ESLint and Prettier)
- Write tests for new features
- Update documentation for API changes
- Add JSDoc comments for public APIs

## Testing

- Write unit tests for utility functions
- Write integration tests for hooks
- Ensure SSR compatibility
- Test in both development and production builds

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Update the CHANGELOG.md with your changes
3. Ensure all tests pass and the build succeeds
4. Request review from maintainers

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community

## Questions?

Feel free to open an issue for any questions or concerns.
