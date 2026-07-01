# Biolab Laboratorio e Clinica

Site premium criado do zero em Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion e Supabase.

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:3000`.

## Supabase

1. Copie `.env.example` para `.env.local`.
2. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Rode o SQL de `supabase-schema.sql` no editor SQL do Supabase.

O site funciona com dados iniciais mesmo sem Supabase, e o painel em `/admin` ja mostra os modulos editaveis para conexao com as tabelas.
