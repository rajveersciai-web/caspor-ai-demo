import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for Workflow ROI & LLM Cost Savings Simulator
  const [monthlyActiveDeals, setMonthlyActiveDeals] = useState<number>(350);
  const [manualOpsHoursSaved, setManualOpsHoursSaved] = useState<number>(25);
  const [automatedFollowUpLiftPct, setAutomatedFollowUpLiftPct] = useState<number>(34);
  const [aiTokenCacheHitRatePct, setAiTokenCacheHitRatePct] = useState<number>(96);

  // Calculations for Simulator
  const projectedPipelineRevenue_K = monthlyActiveDeals * (1 + automatedFollowUpLiftPct / 100) * 1.8;
  const monthlyTokenCostSavings_USD = (monthlyActiveDeals * 45 * (aiTokenCacheHitRatePct / 100));
  const estimatedROIMultiplier = (projectedPipelineRevenue_K / 25).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> Caspor AI Workflow ROI, Token Savings & Competitive Benchmarks
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Interactive workflow simulation, token cost-optimization metrics, and visual latency/cost benchmarking against legacy webhook tools and bloated CRMs.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Competitive Latency & Cost Comparison Bar Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> Competitive Latency & Cost-per-Workflow Matrix
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Caspor vs Legacy
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Contrasting Caspor AI's 14ms cached agent latency and low token cost-per-workflow against legacy webhook tools and bloated CRMs.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Caspor AI (Cached pgvector)', latency: 14, cost: '$0.0012', widthPct: 15, color: '#34d399' },
              { name: 'Zapier / Make Webhooks', latency: 420, cost: '$0.0450', widthPct: 85, color: '#f43f5e' },
              { name: 'HubSpot / GoHighLevel Automation', latency: 320, cost: '$0.0320', widthPct: 65, color: '#fbbf24' },
              { name: 'Standard Uncached LLM API', latency: 490, cost: '$0.0650', widthPct: 95, color: '#c084fc' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.latency}ms ({item.cost}/flow)
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.widthPct}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Multi-Agent Token Savings & Cache Efficiency */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> Token-Cost-Optimized Multi-Agent Router
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              96.7% Token Cut
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            In-memory contiguous pgvector cache performance across 24/7 customer-facing WhatsApp bots, voice agents, and AI SDRs.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { tier: 'Week 1', cacheHit: 82 },
              { tier: 'Week 2', cacheHit: 89 },
              { tier: 'Week 3', cacheHit: 93 },
              { tier: 'Week 4', cacheHit: 96.7 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`Cache Hit Rate: ${d.cacheHit}%`}
                    style={{
                      width: '28px',
                      height: `${d.cacheHit}%`,
                      background: 'linear-gradient(180deg, #22d3ee, #0891b2)',
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.tier}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>
            <span>● In-Memory pgvector Cache Hit Rate (%)</span>
          </div>
        </div>

        {/* Chart 3: Interactive Workflow ROI & Cost Savings Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Interactive Workflow ROI & Cost Savings Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Revenue Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust Monthly Active Deals, Manual Ops Hours Saved, Follow-Up Lift, and AI Token Cache Hit Rate to model projected revenue and cost savings.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Monthly Active Deals</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{monthlyActiveDeals} deals</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="50"
                value={monthlyActiveDeals}
                onChange={(e) => setMonthlyActiveDeals(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Manual Ops Hours Saved/Week</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{manualOpsHoursSaved} hrs/wk</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                step="5"
                value={manualOpsHoursSaved}
                onChange={(e) => setManualOpsHoursSaved(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Automated Follow-Up Lift (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>+{automatedFollowUpLiftPct}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="75"
                step="1"
                value={automatedFollowUpLiftPct}
                onChange={(e) => setAutomatedFollowUpLiftPct(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>AI Token Cache Hit Rate (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{aiTokenCacheHitRatePct}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="99"
                step="1"
                value={aiTokenCacheHitRatePct}
                onChange={(e) => setAiTokenCacheHitRatePct(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PROJECTED PIPELINE</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${projectedPipelineRevenue_K.toFixed(0)}k ARR</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>TOKEN SAVINGS / MO</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${monthlyTokenCostSavings_USD.toFixed(0)}</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ROI MULTIPLIER</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{estimatedROIMultiplier}x</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
