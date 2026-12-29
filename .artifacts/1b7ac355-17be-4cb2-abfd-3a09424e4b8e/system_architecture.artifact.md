# Neolattic AI - System Architecture

## Overview
Neolattic AI is a multi-tenant Universal AI Assistant SaaS Platform built for businesses to create, train, deploy, and manage AI assistants without coding.

## Component Architecture

```mermaid
graph TD
    User([User / Visitor]) -->|Web / Dashboard| Web[Next.js App Router (apps/web)]
    User -->|Embeddable Widget| Widget[JavaScript Chat Widget (apps/widget)]
    Web -->|REST / WS API| API[FastAPI Backend (apps/api)]
    Widget -->|Secure Public Token| API
    API -->|Celery Tasks| Worker[Background Worker (apps/worker)]
    Worker -->|Embeddings / RAG| OpenAI[OpenAI API]
    API -->|Vector Search & Relational Data| DB[(PostgreSQL + pgvector)]
    Worker -->|Object Storage| S3[(S3 / MinIO Object Storage)]
    API -->|Caching & Rate Limiting| Redis[(Redis)]
```

## Security & Multi-Tenancy
- **Tenant Isolation**: Row-level tenant IDs on all relational tables (`organization_id`) combined with explicit server-side authorization checks.
- **Widget Security**: Short-lived public widget tokens, strict domain origin validation (`widget_domains`), and rate limiting.
- **RAG Security**: Strict context boundaries ensuring tenant data never leaks across organizations; prompt injection defense filters on ingested documents and web sources.
