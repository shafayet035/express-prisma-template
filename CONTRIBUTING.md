# Contributing to Express Better Auth Prisma Template

Thank you for your interest in contributing! This document provides guidelines for contributing to this template.

## Getting Started

1. Fork the repository
2. Clone your fork
3. Create a new branch for your feature/fix
4. Make your changes
5. Test your changes
6. Submit a pull request

## Development Setup

```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env

# Start database
docker-compose up -d

# Run migrations
pnpm db:migrate

# Start development server
pnpm dev
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style (Prettier config included)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Commit Messages

Use clear and descriptive commit messages:

```
feat: add new authentication provider
fix: resolve CORS issue
docs: update README with deployment guide
refactor: improve error handling
```

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Ensure all tests pass (if applicable)
3. Update documentation for any new features
4. The PR will be merged once reviewed and approved

## Questions?

Feel free to open an issue for any questions or concerns.
