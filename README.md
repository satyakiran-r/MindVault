# MindVault

A secure notes app scaffold with AI-powered summarization. This repository contains two starter apps and shared utilities to help you prototype local encryption, GitHub OAuth, and AI summarization.

Workspaces:
- `apps/mindvault-vite` — Vite + React + TypeScript (GitHub Pages deploy)
- `apps/mindvault-next` — Next.js + TypeScript (Vercel deploy)
- `packages/common` — shared encryption and AI-stub utilities

Prerequisites
- Node.js 16+ and pnpm installed

Quick start (PowerShell)

```powershell
corepack enable; corepack prepare pnpm@latest --activate
pnpm install
pnpm dev
```

Local dev notes
- The Next.js app exposes a server-side endpoint at `/api/oauth/github` which exchanges the GitHub OAuth `code` for an access token using `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`.
- Copy `.env.example` to `.env.local` and fill in values for local Next.js development.

Environment variables (examples - see `.env.example`)
- `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` — required to test GitHub OAuth flows
- `OPTIONAL_AI_KEY` — if you replace the AI stub with a real provider

TypeScript and paths
- Root `tsconfig.json` maps `@mindvault/*` to `packages/*/src/*`. Apps extend the root tsconfig so you can import `@mindvault/common` directly.

Security note
- Encryption/decryption is performed client-side using the Web Crypto API (AES-GCM). Do not commit secrets to the repo. Use real key management in production.

Deployment
- `apps/mindvault-vite`: GitHub Pages (configure gh-pages or a static host)
- `apps/mindvault-next`: Vercel (automatic deployments from the repository)

CI
- A basic GitHub Actions workflow is included at `.github/workflows/ci.yml` to run tests.

Next steps
- Install dependencies and run `pnpm dev` to start both apps (workspaces). If you want, I can run the install and validate dev servers for you.
