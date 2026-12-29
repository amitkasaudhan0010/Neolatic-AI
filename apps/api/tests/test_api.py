import pytest
from fastapi.testclient import TestClient
from apps.api.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}

def test_auth_register_and_login():
    email = f"testuser_{pytest.importorskip('uuid').uuid4()}@example.com"
    # Register
    reg_res = client.post("/api/v1/auth/register", json={
        "email": email,
        "password": "TestPassword123!",
        "full_name": "Test User"
    })
    assert reg_res.status_code == 200
    user_data = reg_res.json()
    assert user_data["email"] == email

    # Login
    login_res = client.post("/api/v1/auth/login", json={
        "email": email,
        "password": "TestPassword123!"
    })
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data

def test_full_platform_flow():
    import uuid
    email = f"owner_{uuid.uuid4()}@example.com"
    reg = client.post("/api/v1/auth/register", json={"email": email, "password": "Password123!", "full_name": "Org Owner"}).json()
    user_id = reg["id"]

    # 1. Create Organization
    slug = f"org-{uuid.uuid4().hex[:8]}"
    org = client.post(f"/api/v1/organizations?user_id={user_id}", json={"name": "Test Org", "slug": slug}).json()
    org_id = org["id"]
    assert org["slug"] == slug

    # 2. Create Assistant
    bot = client.post(f"/api/v1/assistants?organization_id={org_id}", json={
        "name": "QA Bot",
        "description": "Automated Test Bot",
        "model_name": "gpt-4o",
        "system_prompt": "You are a helpful assistant.",
        "welcome_message": "Welcome to test bot!"
    }).json()
    bot_id = bot["id"]
    assert bot["name"] == "QA Bot"

    # 3. Ingest Knowledge
    source = client.post(f"/api/v1/knowledge/sources?organization_id={org_id}", json={
        "assistant_id": bot_id,
        "source_type": "faq",
        "title": "QA Knowledge",
        "content": "Neolattic AI provides enterprise level AI assistants."
    }).json()
    assert source["chunk_count"] > 0

    # 4. RAG Chat Completion
    chat = client.post("/api/v1/chat/completions", json={
        "assistant_id": bot_id,
        "conversation_id": f"conv-{uuid.uuid4().hex[:6]}",
        "message": "What does Neolattic AI provide?"
    }).json()
    assert "reply" in chat

    # 5. Capture Lead
    lead = client.post("/api/v1/leads", json={
        "assistant_id": bot_id,
        "email": "lead@test.com",
        "name": "Test Lead"
    }).json()
    assert lead["email"] == "lead@test.com"

    # 6. Check Analytics
    analytics = client.get(f"/api/v1/analytics/overview?organization_id={org_id}").json()
    assert analytics["total_conversations"] >= 1
    assert analytics["total_leads"] >= 1
