import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DROP TABLE IF EXISTS knowledge_chunks")
    cursor.execute("""
        CREATE TABLE knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    seed_chunks = [
        # Caspor Core Chunks
        (
            "caspor_core",
            "Caspor AI Platform Overview & Architecture",
            "Caspor AI is an AI-native platform connecting business apps (HubSpot, Salesforce, Zoho, WhatsApp Business API, Slack, Gmail, Stripe) with deterministic AI agents, RAG knowledge bases, and live deal intelligence.",
            json.dumps([0.18, 0.89, 0.35, 0.76]),
            json.dumps({"category": "platform", "version": "4.2"})
        ),
        (
            "caspor_core",
            "Omnichannel Webhook Intake & Integration",
            "Ingests real-time webhooks from WhatsApp Business API, Stripe invoices, HubSpot deal stages, Gmail threads, and Slack notifications securely with zero data loss.",
            json.dumps([0.24, 0.82, 0.42, 0.69]),
            json.dumps({"category": "webhooks", "protocols": "omnichannel"})
        ),
        (
            "caspor_core",
            "Multi-Tenant CRM Isolation & RLS Security",
            "Rigorous tenant isolation using PostgreSQL/Supabase pgvector partitions, row-level security (RLS), and zero-trust cryptographic audit trails for enterprise compliance.",
            json.dumps([0.20, 0.86, 0.38, 0.72]),
            json.dumps({"category": "security", "isolation": "strict"})
        ),
        (
            "caspor_core",
            "Token-Bounded RAG Synthesis & Guardrails",
            "Grounds every automated customer reply, billing estimate, and CRM recommendation in verified tenant knowledge bases using a 0.25 similarity confidence gate and bounded 1-step query rewrite loop.",
            json.dumps([0.22, 0.84, 0.40, 0.70]),
            json.dumps({"category": "rag", "guardrails": "fail-closed"})
        ),
        # CRM Deals & Next-Best-Action Chunks
        (
            "crm_deals",
            "Multi-App Deal Intelligence & Conversion Scoring",
            "Continuously analyzes live CRM pipelines, WhatsApp/email threads, and lead enrichment signals to calculate real-time conversion probability scores and surface winning deal insights.",
            json.dumps([0.31, 0.64, 0.82, 0.46]),
            json.dumps({"category": "deals", "scoring": "composite"})
        ),
        (
            "crm_deals",
            "Automated Next-Best-Action & Draft Follow-Ups",
            "Instantly drafts contextual follow-up emails, WhatsApp messages, and Slack alerts based on buyer sentiment, recent product demo engagement, and pricing objections.",
            json.dumps([0.29, 0.67, 0.79, 0.48]),
            json.dumps({"category": "automation", "action": "next_best"})
        ),
        (
            "crm_deals",
            "Pipeline Revenue Velocity & Conversion Lift",
            "Delivers an average 34% increase in sales pipeline velocity and 28% higher close rates by eliminating manual CRM data entry and automating multi-touch outreach.",
            json.dumps([0.33, 0.61, 0.85, 0.44]),
            json.dumps({"category": "revenue", "lift_pct": 34})
        ),
        (
            "crm_deals",
            "Cross-Platform Sync: HubSpot, Salesforce & Zoho",
            "Bi-directional synchronization across HubSpot, Salesforce, and Zoho CRMs ensures deal stages, contact properties, and meeting notes update instantly across all teams.",
            json.dumps([0.27, 0.68, 0.78, 0.50]),
            json.dumps({"category": "sync", "integrations": "hubspot_salesforce_zoho"})
        ),
        # Agent Router & Token Optimization Chunks
        (
            "agent_router",
            "Token-Cost-Optimized Multi-Agent Router",
            "Hybrid LLM routing across OpenAI, Claude, and Gemini combined with an in-memory contiguous pgvector/Supabase cache achieving 14ms cached lookup vs 420ms uncached.",
            json.dumps([0.78, 0.23, 0.58, 0.92]),
            json.dumps({"category": "router", "token_savings": "96.7%"})
        ),
        (
            "agent_router",
            "24/7 WhatsApp Bots & AI SDR Execution",
            "Powers autonomous 24/7 customer-facing WhatsApp bots, voice agents, and AI SDRs at predictable unit cost with zero latency spikes during traffic surges.",
            json.dumps([0.74, 0.25, 0.60, 0.88]),
            json.dumps({"category": "agents", "availability": "24/7"})
        ),
        (
            "agent_router",
            "Competitive Benchmarking vs Legacy Webhook Tools",
            "Contrasts Caspor AI's 14ms cached agent latency and low token cost-per-workflow against legacy webhook tools (Zapier, Make) and bloated CRMs (HubSpot, GoHighLevel).",
            json.dumps([0.76, 0.21, 0.55, 0.90]),
            json.dumps({"category": "benchmarks", "latency_ms": 14})
        ),
        (
            "agent_router",
            "Dynamic Model Failover & Cost Guardrails",
            "Automatically switches between frontier LLMs based on query complexity and budget caps, ensuring zero dropped requests and maximum cost efficiency.",
            json.dumps([0.80, 0.20, 0.62, 0.94]),
            json.dumps({"category": "failover", "cost_control": "active"})
        ),
        # Legacy Tenants for test compatibility
        (
            "agentpress",
            "Vector Knowledge Index v4",
            "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
            json.dumps([0.15, 0.88, 0.32, 0.74]),
            json.dumps({"category": "telemetry", "version": "4.2"})
        ),
        (
            "timple_ai",
            "Timple Neural Synthesizer",
            "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
            json.dumps([0.31, 0.62, 0.84, 0.45]),
            json.dumps({"category": "ai_core", "framework": "Timple-v3"})
        ),
        (
            "irukadark",
            "Irukadark Low-Latency Grid",
            "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
            json.dumps([0.76, 0.21, 0.55, 0.90]),
            json.dumps({"category": "edge", "latency_target_ms": 100})
        )
    ]
    
    cursor.executemany("""
        INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
        VALUES (?, ?, ?, ?, ?)
    """, seed_chunks)
    conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
