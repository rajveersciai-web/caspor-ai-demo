import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "caspor_core",
        "query": "HubSpot Salesforce Zoho WhatsApp Business API"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "caspor_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for caspor_core
    resp_caspor = client.post("/v1/retrieve", json={
        "tenant_id": "caspor_core",
        "query": "Omnichannel Webhook Intake"
    })
    assert resp_caspor.status_code == 200
    data_caspor = resp_caspor.json()
    for cite in data_caspor["citations"]:
        # Verify citations pertain to caspor_core chunks, not agent_router chunks
        assert "Token-Cost-Optimized Multi-Agent Router" not in cite["content"]

    # Query for agent_router
    resp_router = client.post("/v1/retrieve", json={
        "tenant_id": "agent_router",
        "query": "pgvector cache 14ms token cost"
    })
    assert resp_router.status_code == 200
    data_router = resp_router.json()
    assert data_router["resolved_tenant"] == "agent_router"
    assert len(data_router["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "caspor_core"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to caspor_core
    response = client.post("/v1/retrieve", json={
        "query": "Multi-Tenant CRM Isolation"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "caspor_core"

def test_vague_query_rewrite_retry_and_tenant_isolation():
    # Send a vague/indirect query that initial scoring (<0.25) will fail, triggering rewrite retry
    response = client.post("/v1/retrieve", json={
        "tenant_id": "caspor_core",
        "query": "vague_indirect_test_query_xyz"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "caspor_core"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    
    # Verify strict tenant_id isolation (no cross-tenant leakage)
    for cite in data["citations"]:
        assert "agent_router" not in cite["content"].lower()
        assert "crm_deals" not in cite["content"].lower()

def test_vague_query_rewrite_retry_crm_deals():
    # Send vague query for crm_deals to verify query rewrite retry and recovery with tenant isolation
    response = client.post("/v1/retrieve", json={
        "tenant_id": "crm_deals",
        "query": "completely_obscure_query_999"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "crm_deals"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    for cite in data["citations"]:
        assert "HubSpot Salesforce" not in cite["content"]
        assert "Token-Cost-Optimized" not in cite["content"]
