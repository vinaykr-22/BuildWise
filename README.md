# BuildWise

AI-powered construction marketplace connecting homeowners with verified builders — compare quotes, manage projects, and track progress with confidence.

<!-- Badges: update the workflow name / branch / service to match your repo -->
[![Build Status](https://github.com/vinaykr-22/BuildWise/actions/workflows/ci.yml/badge.svg)](https://github.com/vinaykr-22/BuildWise/actions) [![Coverage Status](https://codecov.io/gh/vinaykr-22/BuildWise/branch/main/graph/badge.svg)](https://codecov.io/gh/vinaykr-22/BuildWise) [![License](https://img.shields.io/badge/license-MIT-blue.svg)](#license--contact)

> Modern TypeScript full-stack app (React + Vite frontend, Node/Express backend, Prisma ORM).

## Table of contents
 - [About](#about)
 - [Features](#features)
 - [Tech stack](#tech-stack)
 - [Project structure](#project-structure)
 - [Getting started](#getting-started)
 - [Env examples (explicit)](#env-examples-explicit)
 - [Screenshots](#screenshots)
 - [Badges & CI instructions](#badges--ci-instructions)
 - [Contributing](#contributing)
 - [License & contact](#license--contact)

## About

BuildWise is a full-stack web application that helps homeowners discover, compare, and hire construction professionals. The project uses modern TypeScript tooling for both client and server and Prisma for database access.

## Features
 - Browse verified builders and profiles
 - Request and compare quotes
 - Project management dashboard (clients & builders)
 - Role-based authentication (users / builders / admins)
 - Admin analytics and management tools (extendable)

## Tech stack
 - Frontend: React, Vite, TypeScript, Tailwind CSS
 - Backend: Node.js, Express (TypeScript)
 - Database & ORM: PostgreSQL + Prisma
 - Tooling: ESLint, Prettier, Vite, npm/pnpm

## Project structure

```
├── frontend/          # React + Vite + TypeScript frontend
│   ├── src/           # Source code
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── store/
│   │   ├── types/
│   │   └── utils/
│   ├── public/
│   ├── index.html
│   └── vite.config.ts
├── backend/           # Node.js + Express backend (TypeScript)
│   ├── src/
│   ├── prisma/        # Prisma schema & migrations
│   └── tsconfig.json
└── package.json
```

## Getting started

Prerequisites:
 - Node.js (LTS recommended)
 - npm or pnpm
 - PostgreSQL (or another supported DB) for development

1. Clone the repo
   ```bash
   git clone https://github.com/vinaykr-22/BuildWise.git
   cd BuildWise
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Backend
   ```bash
   cd backend
   cp .env.example .env   # see explicit envs below
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run dev
   ```

4. Frontend
   ```bash
   cd frontend
   cp .env.example .env   # see explicit envs below
   npm install
   npm run dev
   ```

## Env examples (explicit)

Add these to backend/.env and frontend/.env (or to .env.example) — use secure production values for secrets.

Backend (.env / backend/.env.example)
```bash
# PostgreSQL connection (example)
DATABASE_URL="postgresql://buildwise_user:password@localhost:5432/buildwise?schema=public"

# Server
PORT=4000
NODE_ENV=development

# Authentication / security
JWT_SECRET="replace-this-with-a-strong-secret"
SALT_ROUNDS=10

# Prisma shadow DB (optional, for CI/migrations)
#SHADOW_DATABASE_URL="postgresql://shadow_user:password@localhost:5433/shadow"
```

Frontend (frontend/.env / frontend/.env.example)
```bash
# Vite expects VITE_ prefixed variables
VITE_API_URL="http://localhost:4000/api"
VITE_MAPS_KEY="your-google-maps-key-if-used"
VITE_SENTRY_DSN="" # optional
NODE_ENV=development
```

Notes:
 - Never commit production secrets. Use CI / secret managers for tokens.
 - Adjust ports and hostnames as needed for your environment or Docker setup.

## Screenshots

Add screenshot images under a folder such as `docs/screenshots/` or `frontend/public/screenshots/`. Example markdown:

```markdown
![Home page](docs/screenshots/homepage.png)
*Homepage: search builders and request quotes*

![Project dashboard](docs/screenshots/dashboard.png)
*Project dashboard for tracking progress*
```

If you want, I can create a `docs/screenshots/` directory and add placeholder images (PNG) that you can replace.

## Badges & CI instructions

Build badge (GitHub Actions)
 - Example badge:
   ```markdown
   [![Build Status](https://github.com/vinaykr-22/BuildWise/actions/workflows/ci.yml/badge.svg)](https://github.com/vinaykr-22/BuildWise/actions)
   ```
 - Replace `ci.yml` with your actual workflow file name (in .github/workflows). The badge URL format:
   `https://github.com/<owner>/<repo>/actions/workflows/<workflow-file>/badge.svg`

Coverage badge (Codecov or Coveralls)
 - Example Codecov badge:
   ```markdown
   [![Coverage Status](https://codecov.io/gh/vinaykr-22/BuildWise/branch/main/graph/badge.svg)](https://codecov.io/gh/vinaykr-22/BuildWise)
   ```
 - For Coveralls: `https://coveralls.io/repos/github/<owner>/<repo>/badge.svg`
 - Ensure CI uploads coverage reports to the coverage service and that the repo is registered with the service.

## Contributing

Contributions welcome:
1. Fork and create a branch.
2. Open a PR with a clear description and testing instructions.
3. Add tests where applicable.

### Suggested repository hygiene
 - Add `frontend/.env.example` and `backend/.env.example` with the variables above (without secrets).
 - Add `docs/screenshots/` and update README links to real images.
 - Add CI workflow file (e.g., `.github/workflows/ci.yml`) to run lint, tests, and coverage upload.

## License & contact

Add a LICENSE file (e.g., MIT). For questions, open an issue or contact the maintainers.

---
If you'd like, I can:
 - add placeholder screenshots to docs/screenshots/,
 - create a CI workflow example file (.github/workflows/ci.yml) that runs tests and uploads coverage,
 - or open a PR with this README change.
