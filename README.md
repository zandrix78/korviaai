# Korvia AI

Korvia AI e uma plataforma SaaS para automacao de mensagens do Instagram, inspirada na experiencia operacional do ManyChat. O foco inicial e ajudar criadores, infoprodutores e empresas a capturar leads, responder DMs, automatizar comentarios e usar IA treinada com as informacoes da marca.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Node.js
- OpenAI API
- Meta Instagram Graph API

## Funcionalidades incluidas

- Dashboard com mensagens, leads, conversoes, crescimento diario e atividade ao vivo.
- Conexao com Instagram via rota OAuth preparada para Meta.
- Gerenciamento visual de multiplas contas.
- Automacao por palavras-chave em comentarios e DMs.
- Builder visual com nos conectaveis.
- IA da Korvia com base de conhecimento, tom de voz e endpoint OpenAI.
- Captura e listagem de leads.
- Planos Free, Pro e Business.
- Area admin com usuarios, assinaturas e logs.
- Schema PostgreSQL completo com Prisma.
- Rotas de API para automacoes, leads, IA, Instagram OAuth, webhooks e health check.
- Middleware com headers basicos de seguranca.

## Instalacao

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run dev
```

Acesse:

```bash
http://localhost:3000
```

## Banco de dados

Configure o PostgreSQL em `.env`:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/korvia_ai?schema=public"
```

Com Docker, um exemplo simples:

```bash
docker run --name korvia-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=korvia_ai -p 5432:5432 -d postgres:16
```

Depois rode:

```bash
npm run db:push
```

## Variaveis de ambiente

```bash
DATABASE_URL=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
OPENAI_API_KEY=""
META_APP_ID=""
META_APP_SECRET=""
META_VERIFY_TOKEN="korvia-local-token"
SESSION_SECRET="change-this-secret"
```

## Rotas principais

- `/` Dashboard
- `/instagram` Contas Instagram
- `/automacoes` Regras de comentarios e DMs
- `/ia` Treinamento da IA
- `/builder` Construtor visual
- `/leads` Leads capturados
- `/planos` Planos SaaS
- `/admin` Administracao

## APIs

- `GET /api/health`
- `GET /api/automations`
- `POST /api/automations`
- `GET /api/leads`
- `POST /api/leads`
- `POST /api/ai/reply`
- `GET /api/auth/instagram/connect`
- `GET /api/auth/instagram/callback`
- `GET /api/webhooks/instagram`
- `POST /api/webhooks/instagram`

## Instagram Graph API

1. Crie um app no Meta for Developers.
2. Configure Instagram Login ou Graph API para conta profissional.
3. Defina `META_APP_ID`, `META_APP_SECRET` e `META_VERIFY_TOKEN`.
4. Configure a URL de callback:

```bash
http://localhost:3000/api/auth/instagram/callback
```

5. Configure webhook:

```bash
http://localhost:3000/api/webhooks/instagram
```

Em producao, use HTTPS e valide a assinatura `X-Hub-Signature-256` antes de processar eventos.

## OpenAI

Defina:

```bash
OPENAI_API_KEY="sk-..."
```

O endpoint `POST /api/ai/reply` usa a base de conhecimento e o tom de voz enviados na requisicao para gerar respostas. Para producao, persista documentos em `BrandKnowledge` e adicione busca vetorial ou embeddings.

## Seguranca e producao

- Troque `SESSION_SECRET`.
- Armazene tokens da Meta com KMS, Vault ou servico equivalente.
- Valide assinatura de webhooks da Meta.
- Adicione autenticacao real antes de expor dados por workspace.
- Ative rate limiting em rotas de API.
- Use migrations versionadas com `npm run db:migrate`.
- Configure logs estruturados e alertas para erros de webhooks.

## Proximos passos recomendados

- Implementar login com provedor seguro.
- Finalizar troca de `code` por access token no callback da Meta.
- Persistir e executar fluxos do builder em worker assincrono.
- Adicionar billing com Stripe ou Mercado Pago.
- Adicionar testes de API e componentes criticos.
