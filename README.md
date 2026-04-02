# Portfolio

Portfolio pessoal com painel administrativo para gerenciamento de conteúdo.

## Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS
- **Backend:** Next.js Route Handlers
- **Banco de dados:** PostgreSQL via Supabase
- **Autenticação:** Supabase Auth (Magic Link)
- **Infraestrutura:** Monorepo com npm workspaces

## Apps

- `apps/web` — portfolio público
- `apps/admin` — painel administrativo

## Migrations

As migrations do banco ficam em `supabase/migrations/` e são aplicadas via Supabase CLI.