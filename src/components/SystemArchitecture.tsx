import React from 'react';
import { Layers, Cpu, Shield, Zap, Activity } from 'lucide-react';

export const SystemArchitecture: React.FC = () => {
  return (
    <div className="architecture-page">
      <div className="arch-hero">
        <div className="badge" style={{ margin: '0 auto' }}>
          <Layers size={14} /> Telemetry & Infrastructure
        </div>
        <h2>System Architecture</h2>
        <p>
          Inspect the enterprise-grade multi-tenant webhook pipeline, token-optimized multi-agent router, and zero-trust security guardrails.
        </p>
      </div>

      <div className="pipeline-diagram glass-panel">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
          <Activity size={18} color="#22d3ee" /> Caspor AI 4-Step Enterprise Pipeline
        </h3>
        <div className="pipeline-steps">
          <div className="pipeline-node">
            <span className="pipeline-node-title">1. Omnichannel Webhook Intake</span>
            <span className="pipeline-node-sub">WhatsApp / HubSpot / Stripe</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">2. Composite Deal & Intent Scoring</span>
            <span className="pipeline-node-sub">Conversion Probability Engine</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">3. Token-Bounded RAG Synthesis</span>
            <span className="pipeline-node-sub">pgvector & 0.25 Gate</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">4. Multi-Tenant CRM Isolation</span>
            <span className="pipeline-node-sub">RLS & Zero-Trust Audit</span>
          </div>
        </div>
      </div>

      <div className="arch-grid">
        <div className="arch-card">
          <div className="arch-card-icon">
            <Cpu size={24} />
          </div>
          <h3>Multi-Tenant CRM Isolation</h3>
          <p>
            Cryptographic tenant partitions and PostgreSQL row-level security (RLS) ensure zero data leakage across isolated vector memory spaces.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Isolation Integrity</span>
            <span className="metric-value">99.999%</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Zap size={24} />
          </div>
          <h3>Sub-Millisecond Routing</h3>
          <p>
            In-memory contiguous pgvector caching layers guarantee sub-20ms roundtrip inference synthesis and 96.7% token spend reduction.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Cached Latency</span>
            <span className="metric-value">14.0 ms</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Shield size={24} />
          </div>
          <h3>Security Guardrails</h3>
          <p>
            Automated prompt injection defense, PII scrubbing filters, and fail-closed 0.25 confidence gates run synchronously prior to response dispatch.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Threats Blocked</span>
            <span className="metric-value">1,842 / hr</span>
          </div>
        </div>
      </div>
    </div>
  );
};
