# E-commerce

Template de e-commerce com Next.js, PostgreSQL e Prisma ORM.

## Stack

- Next.js 16 com App Router
- React 19
- Prisma ORM 7
- PostgreSQL 17
- Docker Compose
- Biome
- Tailwind CSS 4

## Requisitos

- Node.js 24 ou compatível com o projeto
- pnpm 10
- Docker e Docker Compose

## Variáveis de ambiente

Use o arquivo de exemplo como referência:

```bash
cp .env.example .env
```

Variáveis principais:

```env
DATABASE_URL="postgresql://ecommerce:ecommerce@localhost:5432/ecommerce?schema=public"
DATABASE_POOL_SIZE=10
```

## Subir com Docker

O Compose sobe o PostgreSQL, espera o banco ficar saudável, aplica as migrations e inicia o servidor Next.js.

```bash
docker compose up -d
```

Serviços:

- App: http://localhost:3000
- Healthcheck: http://localhost:3000/api/health
- PostgreSQL: localhost:5432

Para acompanhar logs:

```bash
docker compose logs -f app
```

Para parar:

```bash
docker compose down
```

## Desenvolvimento local

Suba apenas o banco:

```bash
docker compose up -d postgres
```

Instale dependências e gere o client Prisma:

```bash
pnpm install
pnpm db:generate
```

Aplique migrations:

```bash
pnpm db:migrate
```

Inicie o Next.js:

```bash
pnpm dev
```

## Comandos úteis

```bash
pnpm lint
pnpm build
pnpm db:generate
pnpm db:migrate
pnpm db:deploy
pnpm db:studio
```

## Prisma

O schema fica em `prisma/schema.prisma`.

O client é gerado em `src/generated/prisma` e não é versionado. A aplicação usa `src/lib/prisma.ts`, que mantém um singleton em desenvolvimento e usa o adapter oficial `@prisma/adapter-pg` com pool configurável por `DATABASE_POOL_SIZE`.
