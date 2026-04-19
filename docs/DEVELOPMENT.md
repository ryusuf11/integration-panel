<!-- generated-by: gsd-doc-writer -->
# Development Guide

This guide covers local development setup, available scripts, code style conventions, and the pull request process for contributing to the sync-panel project.

## Local Setup

1. Clone the repository and navigate to the project directory:

   ```bash
   git clone <repository-url>
   cd sync-panel
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment example file and set the API base URL:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `VITE_SYNC_API_URL` to point to your local or development API server.

4. Start the development server:

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173` (Vite default).

## Build Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Type-check with `tsc -b` then produce an optimised production bundle in `dist/` |
| `npm run preview` | Serve the production build locally for manual verification |
| `npm run lint` | Run ESLint across all `.ts` and `.tsx` files |
| `npm test` | Run unit tests with Vitest in watch mode |
| `npm run test:run` | Run unit tests once (non-interactive, suitable for CI) |
| `npm run test:e2e` | Run Playwright end-to-end tests (requires a running dev or preview server) |

## Code Style

The project uses **ESLint** and **Prettier** together. ESLint enforces correctness and React-specific rules; Prettier handles formatting. The two are integrated via `eslint-config-prettier` so there are no conflicting rules.

**ESLint** — config file: `eslint.config.js`

Active plugins and rules:
- `typescript-eslint` — TypeScript-aware linting
- `eslint-plugin-react` and `eslint-plugin-react-hooks` — React best practices
- `eslint-plugin-react-refresh` — Fast Refresh compatibility
- `eslint-plugin-simple-import-sort` — enforces sorted imports (errors on violation)
- `react/forbid-dom-props` and `react/forbid-component-props` — warns on inline `style` props

Run the linter:

```bash
npm run lint
```

**Prettier** — config file: `.prettierrc`

| Setting | Value |
|---------|-------|
| `semi` | `false` |
| `singleQuote` | `true` |
| `tabWidth` | `2` |
| `trailingComma` | `"all"` |
| `printWidth` | `100` |

Format a file or the whole project using your editor's Prettier integration, or run it directly:

```bash
npx prettier --write .
```

**TypeScript** — `tsconfig.json` enforces strict mode. The build step (`tsc -b`) must pass before a production bundle is produced.

## Branch Conventions

No branch naming convention is formally documented in the repository. The following is the recommended approach based on the commit history:

- Main branch: `main`
- Feature branches: `feat/<short-description>` (e.g., `feat/conflict-resolution-ui`)
- Bug fix branches: `fix/<short-description>`
- Documentation branches: `docs/<short-description>`

Keep branches short-lived and focused on a single concern.

## PR Process

No pull request template is configured in `.github/`. Follow these guidelines when submitting a PR:

- Ensure `npm run lint` and `npm run test:run` both pass locally before opening the PR.
- Run `npm run build` to confirm the production build succeeds.
- Provide a clear title using conventional commit format (e.g., `feat: add conflict resolution drawer`).
- Include a short description of what changed and why.
- Link any related issues or design references in the PR body.
- For UI changes, include a screenshot or screen recording in the description.
