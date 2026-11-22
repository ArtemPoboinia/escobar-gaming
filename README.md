# Escobar Gaming

Monorepo containing the public website and the Sanity content studio.

## Structure

- `apps/web` — React + Vite website
- `apps/studio` — Sanity Studio

## Setup

```bash
npm install
cp apps/web/.env.example apps/web/.env.local
```

## Development

```bash
npm run dev:web
npm run dev:studio
```

## Validation

```bash
npm run lint
npm run build
```
