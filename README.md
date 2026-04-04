# Portfolio

Portfolio pessoal com painel administrativo para gerenciamento de conteúdo.

## Stack

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS
- **Backend:** Next.js Route Handlers
- **Banco de dados:** PostgreSQL via Supabase
- **Autenticação:** Supabase Auth (Google OAuth)
- **Infraestrutura:** Monorepo com npm workspaces

## Apps

- `apps/web` — portfolio público
- `apps/admin` — painel administrativo

## Migrations

As migrations do banco ficam em `supabase/migrations/` e são aplicadas via Supabase CLI.
```bash
npx supabase db push
```

## Rodando localmente
```bash
# Instalar dependências
npm install

# Rodar o portfolio público
cd apps/web && npm run dev

# Rodar o painel admin
cd apps/admin && npm run dev
```