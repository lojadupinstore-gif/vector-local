# VectorFy

Micro SaaS que transforma imagens de IA (PNG/JPG/WebP) em SVGs profissionais prontos para uso comercial.

## Stack

- **Next.js 14** (App Router, TypeScript strict)
- **Tailwind CSS** + shadcn/ui components
- **PostgreSQL** via Prisma ORM
- **NextAuth.js v5** com Google OAuth
- **Stripe** (créditos avulsos + assinaturas)
- **Cloudinary** (storage de imagens e SVGs)
- **Vectorizer.ai** (motor de vetorização)
- **Anthropic Claude** (diagnóstico de imagens)
- **Resend** (emails transacionais)

## Setup local

### 1. Pré-requisitos

- Node.js 18+
- PostgreSQL (local ou Supabase)
- Contas: Google Cloud, Stripe, Cloudinary, Vectorizer.ai, Anthropic, Resend

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

```bash
cp .env.example .env.local
# Preencher todas as variáveis no .env.local
```

### 4. Configurar banco de dados

```bash
npx prisma db push
```

### 5. Rodar o projeto

```bash
npm run dev
```

Acesse `http://localhost:3000`.

## Stripe (desenvolvimento)

Para testar webhooks localmente:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copie o `STRIPE_WEBHOOK_SECRET` gerado para o `.env.local`.

## Deploy (Vercel + Supabase)

1. Criar projeto no [Supabase](https://supabase.com) → copiar `DATABASE_URL`
2. Fazer push para GitHub
3. Importar projeto no [Vercel](https://vercel.com)
4. Adicionar todas as env vars no painel da Vercel
5. Deploy automático

## Sistema de créditos

| Qualidade    | Créditos |
|--------------|----------|
| Rápido       | 1        |
| Profissional | 3        |
| Premium      | 5        |

| Plano   | Créditos/mês | Preço     |
|---------|--------------|-----------|
| Starter | 50           | R$ 47,90  |
| Pro     | 150          | R$ 89,90  |
| Studio  | 400          | R$ 169,90 |

## Regras de negócio

- Diagnóstico é sempre gratuito e não exige cadastro
- Crédito só é debitado após confirmação
- Falha na vetorização devolve créditos automaticamente
- Usuários FREE: arquivos disponíveis por 30 dias
- Assinantes: arquivos disponíveis por 90 dias
