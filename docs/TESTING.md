<!-- generated-by: gsd-doc-writer -->
# Testing

## Test Framework and Setup

Sync Panel uses two testing frameworks:

- **Vitest** (`^4.1.4`) — unit and component tests, running in a jsdom environment
- **Playwright** (`^1.59.1`) — end-to-end tests against a running dev server

Both frameworks are configured at the project root. Vitest uses `vitest.config.ts` and Playwright uses `playwright.config.ts`.

**Vitest setup file:** `src/test/setup.ts` — imports `@testing-library/jest-dom` to add DOM assertion matchers globally.

**Testing utilities in use:**
- `@testing-library/react` (`^16.3.2`) — rendering React components in tests
- `@testing-library/user-event` (`^14.6.1`) — simulating user interactions
- `@testing-library/jest-dom` (`^6.9.1`) — extended DOM matchers (e.g., `toBeInTheDocument`)

Before running tests, install dependencies:

```bash
npm install
```

## Running Tests

### Unit and Component Tests (Vitest)

Run in watch mode (default — re-runs on file changes):

```bash
npm test
```

Run once without watching:

```bash
npm run test:run
```

### End-to-End Tests (Playwright)

Start the dev server first, then run Playwright tests in a separate terminal:

```bash
# Terminal 1 — start dev server
npm run dev

# Terminal 2 — run e2e tests
npm run test:e2e
```

Playwright is configured to run against `http://localhost:5173`. In CI it runs with 1 worker and 2 retries; locally it runs with the default worker count and no retries.

E2E results are written as an HTML report (Playwright's `html` reporter).

## Writing New Tests

### File Naming Conventions

Two naming patterns are in use in this project:

- **Co-located test files:** `ComponentName.test.tsx` or `hookName.test.ts` placed next to the source file
  - Example: `src/App.test.tsx`, `src/features/detail/DetailDrawer.test.tsx`, `src/features/review/SyncReview.test.tsx`
- **`__tests__` subdirectory:** files placed in a `__tests__/` folder within the feature or hooks directory
  - Example: `src/features/detail/__tests__/SyncTrigger.test.tsx`, `src/hooks/__tests__/useSyncMutation.test.ts`

Either convention is acceptable. Prefer co-location for component tests and `__tests__/` directories for hooks and utilities.

### Test Helper Patterns

- **Shared setup file:** `src/test/setup.ts` — imported automatically by Vitest via `setupFiles` config. Add global test setup here (e.g., additional matchers or mock resets).
- **QueryClient wrapper:** Tests involving React Query hooks or components wrap renders in `<QueryClientProvider>`. Create a fresh `QueryClient` per test file or per test to avoid shared state.
- **Vitest mocking:** Use `vi.mock(...)` at the module level to mock hooks or API modules. Use `vi.fn()` for callback stubs.

Example component test structure:

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MyComponent } from './MyComponent';

const queryClient = new QueryClient();

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <MyComponent />
      </QueryClientProvider>
    );
    expect(screen.getByText('Expected text')).toBeInTheDocument();
  });
});
```

### End-to-End Tests

Place E2E test files under `tests/e2e/` as configured in `playwright.config.ts`. Tests run on the `chromium` project (Desktop Chrome) by default.

## Coverage Requirements

No coverage threshold is configured in `vitest.config.ts`. Coverage reporting is not currently set up.

To add coverage reporting, install `@vitest/coverage-v8` and update `vitest.config.ts`:

```typescript
test: {
  coverage: {
    provider: 'v8',
    thresholds: {
      lines: 80,
      branches: 80,
      functions: 80,
      statements: 80,
    },
  },
}
```

## CI Integration

No CI workflow files are present in the repository (`.github/workflows/` does not exist). Tests are run locally using the commands above.
