# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run start:dev      # Watch mode with hot reload
npm run start:debug    # Debug mode with watch

# Build & Production
npm run build          # Compile TypeScript
npm run start:prod     # Run compiled app

# Testing
npm run test           # Run unit tests
npm run test:watch     # Watch mode for tests
npm run test -- --testPathPattern="<pattern>"  # Run specific test file
npm run test:e2e       # Run e2e tests
npm run test:cov       # Coverage report

# Code Quality
npm run lint           # ESLint with auto-fix
npm run format         # Prettier formatting
```

## Architecture

This is a NestJS application with TypeORM for database access.

- **Entry Point**: `src/main.ts` - bootstraps the NestJS application on port 3000 (or `PORT` env)
- **Root Module**: `src/app.module.ts` - main application module that imports all feature modules
- **Module Pattern**: NestJS modules encapsulate related controllers, services, and providers
- **Test Files**: Unit tests are co-located with source files (`*.spec.ts`), e2e tests in `test/`
