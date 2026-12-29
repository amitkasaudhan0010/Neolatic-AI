# Neolattic AI - Development Roadmap

## Phase 1: Foundation, Monorepo, DB & Auth
- Monorepo setup (`apps/web`, `apps/api`, `apps/widget`, `apps/worker`)
- PostgreSQL + pgvector database setup & Alembic migrations
- FastAPI authentication (JWT, password hashing, roles)
- Organization management & RBAC
- Next.js dashboard shell & public marketing website

## Phase 2: Assistant Builder & AI RAG Engine
- Assistant CRUD & configuration (personalities, models, system prompts)
- Knowledge ingestion pipeline (PDF, TXT, URL scraping, chunking)
- OpenAI embeddings & `pgvector` semantic search retrieval
- AI chat completion engine with streaming & RAG grounding
- Playground testing interface

## Phase 3: Embeddable Website Chat Widget
- Lightweight JavaScript widget (`apps/widget`) with Shadow DOM isolation
- Domain verification & secure public tokens (`widget_domains`)
- Floating chat UI, file attachments, and lead capture

## Phase 4: Inbox, Leads & Analytics
- Professional conversation support inbox (`conversations`, `messages`)
- Lead generation tracking & CRM export (`leads`)
- Analytics dashboard (token usage, conversation volume, satisfaction)
- White-label branding customization

## Phase 5: Integrations & Developer Portal
- Third-party integrations (Shopify, HubSpot, Slack, Webhooks)
- API key management & developer portal documentation

## Phase 6: Billing & Super Admin
- Stripe subscription billing (Free, Starter, Pro, Business, Enterprise)
- Platform Super Admin panel for global organization & model monitoring

## Phase 7: Testing & Deployment
- Automated test suites (unit, integration, E2E)
- Docker Compose local orchestration & production deployment guides
