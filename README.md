# IndieMehfil

**Intimate Stages. Independent Sound.**  
Frontend platform for **IndieMehfil** built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Motion for React, Lucide React, React Hook Form, and Zod.

## Architecture Overview

```text
src/
├── app/                # Next.js App Router pages & layouts
├── components/
│   ├── artists/        # Artist cards, directory, and showcase submission modal
│   ├── common/         # Brand buttons, section headers, marquee, motion wrappers
│   ├── events/         # Event cards, catalog filters, and pass booking modal
│   ├── layout/         # Sticky glassmorphic Navbar & editorial Footer
│   ├── sections/       # Modular homepage & manifesto sections
│   └── ui/             # shadcn/ui primitives
├── config/             # Environment variables & site metadata
├── data/               # Local mock datasets (decoupled from UI)
├── lib/
│   ├── hooks/          # Custom React data hooks talking only to services/
│   ├── formatters.ts   # Currency, date, and availability formatters
│   └── validators.ts   # Zod validation schemas
├── services/           # Centralized Spring Boot REST + JWT API service layer
└── types/              # Centralized TypeScript domain interfaces
```

## Spring Boot REST API Integration

UI components never import `src/data/*.mock.ts` directly. All reads and writes go through `src/services/`:

- `http-client.ts`: Centralized fetch wrapper reading `NEXT_PUBLIC_API_BASE_URL`, attaching `Authorization: Bearer <jwt>` headers, and mapping Spring Boot error payloads.
- `auth.service.ts`: Token persistence & `/auth/login`, `/auth/register`, `/auth/me` contracts ready for Spring Security + JWT.
- `events.service.ts`, `artists.service.ts`, `newsletter.service.ts`, `editorial.service.ts`: Switch automatically between local mock mode and live Spring Boot endpoints via `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_USE_MOCK_DATA=true
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Local Development

```bash
npm install
npm run dev
```
