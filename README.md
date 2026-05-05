# Linha Oito

E-commerce de catálogo funcional com Next.js, PostgreSQL e Prisma ORM.

## Stack

- Next.js 16 com App Router
- React 19
- Prisma ORM 7
- PostgreSQL 17
- Docker Compose
- Stripe Checkout
- Biome
- Tailwind CSS 4

## Funcionalidades

- Vitrine responsiva com busca e filtros por categoria, tipo, preço e ordenação
- Produtos mockados por seed, com imagens, tags, estoque e destaques
- Cadastro, login, logout e sessão persistida no banco
- Checkout modular com providers `MOCK`, `MANUAL` e `STRIPE`
- Webhook Stripe para reconciliar checkout concluído
- Área autenticada para acompanhar pedidos e status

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
APP_URL="http://localhost:3000"
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

## Subir com Docker

O Compose sobe o PostgreSQL, espera o banco ficar saudável, roda o serviço `setup` para aplicar migrations/seed e inicia o servidor Next.js em uma imagem standalone.

```bash
docker compose up -d
```

O seed cria o catálogo mockado e a conta demo automaticamente.

Serviços:

- App: http://localhost:3000
- Healthcheck: http://localhost:3000/api/health
- PostgreSQL: localhost:5432

Conta demo:

- E-mail: `demo@commerce.local`
- Senha: `Demo@12345`

Para acompanhar logs:

```bash
docker compose logs -f app
```

Para ver migrations e seed:

```bash
docker compose logs setup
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

Preencha o banco com dados mock:

```bash
pnpm db:seed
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
pnpm db:seed
pnpm db:studio
```

## Pagamentos

O checkout usa providers internos em `src/lib/payments`.

- `MOCK`: aprova o pagamento imediatamente para desenvolvimento.
- `MANUAL`: cria o pedido com pagamento pendente.
- `STRIPE`: cria uma Stripe Checkout Session e redireciona para a URL da Stripe.

Para ativar Stripe, configure:

```env
APP_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

Webhook local:

```bash
stripe listen --forward-to localhost:3000/api/payments/stripe/webhook
```

## Prisma

O schema fica em `prisma/schema.prisma`.

O client é gerado em `src/generated/prisma` e não é versionado. A aplicação usa `src/lib/prisma.ts`, que mantém um singleton em desenvolvimento e usa o adapter oficial `@prisma/adapter-pg` com pool configurável por `DATABASE_POOL_SIZE`.
