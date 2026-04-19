<!-- generated-by: gsd-doc-writer -->
# Getting Started

This guide walks you through setting up sync-panel locally from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js `>= 22`** — The Dockerfile uses `node:22-alpine` as the build base. Use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm) to manage versions.
- **npm** — Bundled with Node.js; used for dependency installation.
- **Docker** and **Docker Compose** (optional) — Required only for the containerised production build path.

## Installation Steps

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd sync-panel
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the example environment file and fill in the required values:

   ```bash
   cp .env.example .env
   ```

   Open `.env` and set `VITE_SYNC_API_URL` to the base URL of your API server:

   ```bash
   VITE_SYNC_API_URL=http://localhost:8080
   ```

   The application will refuse to start if this variable is absent or empty. See [CONFIGURATION.md](./CONFIGURATION.md) for details.

## First Run

Start the Vite development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (Vite default). Hot module replacement is enabled — changes to source files are reflected in the browser immediately.

## Running with Docker

For a production-equivalent build served through nginx:

```bash
# Build the image and start the container
docker-compose up --build
```

The app will be available at `http://localhost:3000` (mapped from container port 80).

To build and run without Compose:

```bash
docker build -t sync-panel .
docker run -p 3000:80 sync-panel
```

> **Note:** Environment variables are embedded into the bundle at build time. Set `VITE_SYNC_API_URL` in your `.env` file before building — changing it after the build has no effect.

## Common Setup Issues

**`Invariant failed: VITE_SYNC_API_URL is required`**
The app checks for this variable at startup and throws if it is missing. Ensure `.env` exists and contains a non-empty value for `VITE_SYNC_API_URL`. See [CONFIGURATION.md](./CONFIGURATION.md).

**Wrong Node.js version**
The project is tested against Node.js 22. If you see unexpected build errors, verify your version with `node --version`. Switch versions with `nvm use 22` or `fnm use 22`.

**Port already in use**
The dev server defaults to port `5173`. If that port is taken, Vite will automatically try the next available port and print the actual URL in the terminal output.

**Docker port conflict**
The Compose file maps container port 80 to host port 3000. If port 3000 is in use, edit the `ports` section in `docker-compose.yml` to use an available port (e.g., `"3001:80"`).

## Next Steps

- **[DEVELOPMENT.md](./DEVELOPMENT.md)** — Local development setup, build commands, and code style.
- **[CONFIGURATION.md](./CONFIGURATION.md)** — Full environment variable reference and per-environment overrides.
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — System overview and component diagram.
