# NEOLATTIC AI — Universal AI Assistant SaaS Platform

NEOLATTIC AI is a multi-tenant Universal AI Assistant SaaS Platform built with FastAPI, Next.js 14 App Router, PostgreSQL + pgvector, Redis, Celery, and Shadow DOM embeddable widgets.

---

## 🌟 Key Features

- **Multi-Tenant Workspaces**: Organization workspace support with member role-based access control (`owner`, `admin`, `member`, `viewer`).
- **AI Assistant Builder**: Create custom AI personas, system prompt instructions, personality presets, model parameters (`gpt-4o`), and greeting welcome messages.
- **Knowledge Base RAG Ingestion**: Upload documents, FAQs, and policy text. Automatic chunking and 1536-dimensional vector embedding storage in PostgreSQL `pgvector`.
- **Universal Embeddable Chat Widget (`apps/widget`)**: Zero-dependency Web Component isolated via Shadow DOM (`attachShadow({ mode: 'open' })`) to prevent host website CSS conflicts.
- **Support Conversations Inbox**: Master-detail inbox for reviewing live visitor chat threads, message transcripts, and session status updates.
- **Lead Capture & Export**: Automatically gather high-intent visitor contact info (Name, Email, Phone) with CSV export.
- **Analytics Dashboard**: Live workspace overview metrics for active sessions, leads gathered, knowledge sources, and estimated token usage/costs.

---

## 🛠️ Architecture

```
neolattic-ai/
├── apps/
│   ├── api/          # FastAPI backend (REST API, Auth, RAG search, Static Widget)
│   ├── web/          # Next.js 14 App Router SaaS Dashboard & Marketing Homepage
│   ├── worker/       # Celery background task worker
│   └── widget/       # Embeddable Shadow DOM chat widget Web Component
├── infrastructure/   # Docker container configurations
└── docker-compose.yml # Local development container orchestration
```

---

## 🚀 Getting Started

### 1. Start Services via Docker Compose
```bash
docker-compose up --build -d
```

### 2. Live Services & URLs
- **SaaS Web Dashboard & Homepage**: `http://localhost:3000`
- **Dashboard Overview**: `http://localhost:3000/dashboard`
- **Assistants Builder**: `http://localhost:3000/dashboard/assistants`
- **Knowledge Base RAG**: `http://localhost:3000/dashboard/knowledge`
- **Conversations Inbox**: `http://localhost:3000/dashboard/inbox`
- **Captured Leads**: `http://localhost:3000/dashboard/leads`
- **FastAPI Documentation**: `http://localhost:8000/docs`
- **Embeddable Widget JS Script**: `http://localhost:8000/static/widget.js`
- **Widget Demo HTML Page**: `http://localhost:3000/demo.html`

---

## 💬 Embed Widget Snippet

To embed an AI Assistant on any external website, add the following script before `</body>`:

```html
<script 
  src="http://localhost:8000/static/widget.js" 
  data-assistant-id="YOUR_ASSISTANT_ID" 
  data-api-url="http://localhost:8000">
</script>
```

---

## 📄 License
MIT License. Developed for Neolattic AI.
