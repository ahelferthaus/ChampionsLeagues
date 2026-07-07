# Champions Leagues

## Project Overview
Sports team management web app built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. Backend uses Supabase. Originally scaffolded with Lovable.

**Live URL**: championsleagues.lovable.app

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Build**: Vite 5
- **Styling**: Tailwind CSS 3 + shadcn/ui (Radix primitives)
- **State**: React Context (TeamContext, AuthProvider) + TanStack React Query
- **Routing**: React Router DOM v6
- **Backend**: Supabase (auth, database)
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts

## Project Structure
```
src/
  App.tsx              # Root component, all routes defined here
  components/          # Feature components (TeamHeader, RosterTable, etc.)
  components/ui/       # shadcn/ui primitives (do not edit directly)
  contexts/            # TeamContext for multi-team selection
  hooks/               # Custom hooks (useAuth, useRoster, useEvents, etc.)
  integrations/        # Supabase client and generated types
  lib/                 # Utilities, demo data, calendar export
  pages/               # Route pages (Dashboard, Roster, Schedule, etc.)
```

## Key Conventions
- Path alias `@/*` maps to `./src/*`
- UI components in `src/components/ui/` are shadcn/ui — avoid modifying them directly
- Supabase types are generated in `src/integrations/supabase/types.ts`
- Demo/mock data lives in `src/lib/demo-*.ts` and `src/lib/mock-*.ts`

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npm run preview` — Preview production build

## Routes
`/` Landing, `/auth` Auth, `/dashboard` Dashboard, `/payments` Payments, `/trips` Trips, `/schedule` Schedule, `/roster` Roster, `/stats` Stats, `/resources` Resources, `/attendance` Attendance, `/recruiting` Recruiting, `/expenses` Expenses, `/profile` Profile, `/clubs/create` Create Club, `/teams/create` Create Team
