# Neolattic AI - Database Schema

## Core Entities & Relationships

### 1. Users & Organizations
- **users**: id, email, password_hash, full_name, avatar_url, is_super_admin, created_at, updated_at
- **organizations**: id, name, slug, logo_url, branding_config (JSON), subscription_tier, stripe_customer_id, created_at, updated_at
- **organization_members**: id, organization_id, user_id, role (owner, admin, manager, developer, support, viewer), created_at, updated_at

### 2. Assistants & Knowledge
- **assistants**: id, organization_id, name, description, avatar_url, model_name, system_prompt, personality_preset, temperature, max_tokens, welcome_message, fallback_message, language, is_active, created_at, updated_at
- **knowledge_sources**: id, organization_id, assistant_id, source_type (pdf, docx, txt, csv, xlsx, url, faq), title, source_metadata (JSON), status (pending, processing, completed, failed), chunk_count, error_message, created_at, updated_at
- **knowledge_chunks**: id, source_id, organization_id, content, chunk_index, token_count, embedding (vector), created_at

### 3. Widget & Domains
- **widget_domains**: id, organization_id, assistant_id, domain, public_token, is_active, created_at, updated_at

### 4. Conversations, Messages & Leads
- **conversations**: id, organization_id, assistant_id, visitor_id, visitor_name, visitor_email, channel, status (active, resolved, escalated), assigned_to, summary, created_at, updated_at
- **messages**: id, conversation_id, sender_type (visitor, assistant, agent), content, sources (JSON), tokens_used, created_at
- **leads**: id, organization_id, conversation_id, assistant_id, name, email, phone, company, requirements, budget, created_at, updated_at

### 5. Integrations, Billing & Audit
- **integrations**: id, organization_id, provider, is_connected, credentials_encrypted (JSON), created_at, updated_at
- **api_keys**: id, organization_id, name, key_hash, prefix, last_used_at, expires_at, created_at
- **subscriptions**: id, organization_id, plan_id, status, current_period_start, current_period_end, cancel_at_period_end, created_at, updated_at
- **usage_events**: id, organization_id, assistant_id, event_type, quantity, cost, created_at
- **audit_logs**: id, organization_id, user_id, action, ip_address, user_agent, details (JSON), created_at
