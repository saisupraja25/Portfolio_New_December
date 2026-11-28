"use client";

import { useState } from 'react';
import type { Project } from '@/lib/data';
import { TechLogo } from '../ui/TechLogo';
import { ArrowUpRight, Plus } from '../ui/Icons';

type Scenario = 'Base' | 'Bull' | 'Bear';

function FPADashboard() {
  const [sc, setSc] = useState<Scenario>('Base');
  const data = {
    Base: { rev: '$14.8M', revD: '+4.2% vs Bud', ebitda: '24.6%', ebD: '+110 bps', varAmt: '-$78.4K', varD: 'Reconciled', bars: [[72, 78], [76, 82], [80, 77], [84, 91], [86, 94], [90, 96]] },
    Bull: { rev: '$16.2M', revD: '+14.1% vs Bud', ebitda: '27.4%', ebD: '+390 bps', varAmt: '+$42.0K', varD: 'Favorable', bars: [[72, 86], [76, 90], [80, 88], [84, 98], [86, 100], [90, 100]] },
    Bear: { rev: '$13.1M', revD: '-7.7% vs Bud', ebitda: '20.1%', ebD: '-340 bps', varAmt: '-$164K', varD: 'Action Req.', bars: [[72, 65], [76, 68], [80, 62], [84, 70], [86, 72], [90, 74]] },
  }[sc];
  const months = ['Q1', 'Q2', 'Q3', 'Q4', 'FY+1', 'FY+2'];

  return (
    <>
      <div className="db-top">
        <span className="db-title">FP&amp;A Executive Output · P&amp;L</span>
        <div className="db-tabs" role="group" aria-label="Scenario toggle">
          {(['Base', 'Bull', 'Bear'] as Scenario[]).map((s) => (
            <button key={s} type="button" className={`db-tab${sc === s ? ' on' : ''}`} onClick={(e) => { e.stopPropagation(); setSc(s); }}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="db-kpis">
        <div className="db-kpi"><small>Net Revenue</small><b>{data.rev}</b><span className={sc === 'Bear' ? 'db-neg' : 'db-pos'}>{data.revD}</span></div>
        <div className="db-kpi"><small>EBITDA Margin</small><b>{data.ebitda}</b><span className={sc === 'Bear' ? 'db-neg' : 'db-pos'}>{data.ebD}</span></div>
        <div className="db-kpi"><small>Cost Variance</small><b>{data.varAmt}</b><span className={sc === 'Bear' ? 'db-neg' : 'db-warn'}>{data.varD}</span></div>
      </div>
      <div className="db-panel">
        <div className="db-sub"><span>Budget (Grey) vs. Actual/Forecast (Teal)</span><span>SQL + DAX</span></div>
        <div className="db-bars">
          {data.bars.map(([bud, act], i) => (
            <div key={months[i]} className="db-bar-col">
              <div className="db-bar-track">
                <span className="db-bar b-bud" style={{ height: `${bud}%` }} />
                <span className="db-bar b-act" style={{ height: `${act}%` }} />
              </div>
              <span className="db-bar-lbl">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="db-foot"><span>Interactive Output · Toggle Scenarios</span><span className="db-pill">Reconciled</span></div>
    </>
  );
}

function ValuationDashboard() {
  return (
    <>
      <div className="db-top">
        <span className="db-title">3-Statement &amp; DCF Valuation Output</span>
        <span className="db-pill">Implied EV $142.6M</span>
      </div>
      <div className="db-kpis">
        <div className="db-kpi"><small>WACC (Base)</small><b>9.5%</b><span className="db-pos">Beta 1.08</span></div>
        <div className="db-kpi"><small>5Y FCF CAGR</small><b>14.2%</b><span className="db-pos">$18.4M Yr5</span></div>
        <div className="db-kpi"><small>Implied Share</small><b>$28.52</b><span className="db-pos">+16.4% Upside</span></div>
      </div>
      <div className="db-panel">
        <div className="db-sub"><span>Sensitivity Matrix: Share Price ($)</span><span>WACC vs. Terminal g</span></div>
        <table className="db-table">
          <thead>
            <tr><th>WACC \ g</th><th>2.0%</th><th>2.5%</th><th>3.0%</th></tr>
          </thead>
          <tbody>
            <tr><td>8.5%</td><td>$31.40</td><td className="db-cell-hi">$33.85</td><td className="db-cell-hi">$36.70</td></tr>
            <tr><td>9.5%</td><td>$26.90</td><td className="db-cell-hi">$28.52</td><td>$30.45</td></tr>
            <tr><td>10.5%</td><td className="db-cell-lo">$23.15</td><td>$24.40</td><td>$25.80</td></tr>
          </tbody>
        </table>
      </div>
      <div className="db-foot"><span>Excel + Python Monte Carlo Verified</span><span>DCF Output</span></div>
    </>
  );
}

function RiskDashboard() {
  const tiers = [
    { label: 'AAA–A', pct: 34 },
    { label: 'BBB', pct: 48 },
    { label: 'BB', pct: 68 },
    { label: 'B / Watch', pct: 86 },
  ];
  return (
    <>
      <div className="db-top">
        <span className="db-title">Credit &amp; Market Risk KRI Monitor</span>
        <span className="db-pill" style={{ background: 'rgba(251,191,36,.15)', color: '#fbbf24' }}>2 KRIs Elevated</span>
      </div>
      <div className="db-kpis">
        <div className="db-kpi"><small>99% 10-Day VaR</small><b>$2.14M</b><span className="db-pos">Within Limit</span></div>
        <div className="db-kpi"><small>Expected Loss</small><b>1.18%</b><span className="db-warn">+14 bps MoM</span></div>
        <div className="db-kpi"><small>Coverage Ratio</small><b>1.42x</b><span className="db-pos">Healthy</span></div>
      </div>
      <div className="db-panel">
        <div className="db-sub"><span>Portfolio Exposure &amp; PD Stress by Credit Tier</span><span>SQL + Python</span></div>
        <div className="db-bars">
          {tiers.map((t) => (
            <div key={t.label} className="db-bar-col">
              <div className="db-bar-track">
                <span className="db-bar b-risk" style={{ height: `${t.pct}%`, width: '58%' }} />
              </div>
              <span className="db-bar-lbl">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="db-foot"><span>Audit-Ready KRI Threshold Engine</span><span>Risk Output</span></div>
    </>
  );
}

function CashFlowDashboard() {
  const weeks = ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'W13'];
  const pts = [62, 58, 70, 66, 78, 84, 92];
  return (
    <>
      <div className="db-top">
        <span className="db-title">13-Week Direct Cash Flow Output</span>
        <span className="db-pill">Covenant Safe</span>
      </div>
      <div className="db-kpis">
        <div className="db-kpi"><small>Ending Cash</small><b>$6.42M</b><span className="db-pos">+$1.1M vs W1</span></div>
        <div className="db-kpi"><small>Min Buffer</small><b>$3.85M</b><span className="db-pos">+$1.35M Cushion</span></div>
        <div className="db-kpi"><small>DSO / DPO</small><b>38 / 44d</b><span className="db-pos">Net +6d Float</span></div>
      </div>
      <div className="db-panel">
        <div className="db-sub"><span>Rolling Ending Cash Balance ($M)</span><span>Treasury Forecast</span></div>
        <div className="db-bars">
          {pts.map((h, i) => (
            <div key={weeks[i]} className="db-bar-col">
              <div className="db-bar-track">
                <span className="db-bar b-act" style={{ height: `${h}%`, width: '56%' }} />
              </div>
              <span className="db-bar-lbl">{weeks[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="db-foot"><span>Automated Weekly AR/AP Roll-Up</span><span>Treasury Output</span></div>
    </>
  );
}

function OutputDashboard({ kind }: { kind: Project['ui'] }) {
  if (kind === 'fpa') return <FPADashboard />;
  if (kind === 'valuation') return <ValuationDashboard />;
  if (kind === 'risk') return <RiskDashboard />;
  return <CashFlowDashboard />;
}

export default function WorkAccordion({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="wk-list">
      {projects.map((p, i) => {
        const isOpen = open === i;
        return (
          <article
            key={p.id}
            className={`wk-panel${isOpen ? ' open' : ''}`}
            tabIndex={0}
            data-open={isOpen}
            aria-label={p.title}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
          >
            <div className="wk-spine" aria-hidden={isOpen}>
              <span className="mono">{p.index}</span>
              <h3>{p.title}</h3>
              <span className="wk-plus"><Plus /></span>
            </div>
            <div className="wk-open" aria-hidden={!isOpen}>
              <div className="wk-info">
                <p className="wk-kick">{p.index} · {p.kicker}</p>
                <h3>{p.title}</h3>
                <p className="wk-impact">● {p.impact}</p>
                <p className="wk-desc">{p.description}</p>
                <ul className="wk-feats">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="wk-tech">
                  {p.tech.map((t) => (
                    <span key={t.name} className="chip">
                      <TechLogo logo={t.logo} size={14} />{t.name}
                    </span>
                  ))}
                </div>
                {p.github && (
                  <a className="btn btn-ink" href={p.github} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1} style={{ marginTop: 18 }}>
                    View on GitHub <ArrowUpRight />
                  </a>
                )}
              </div>
              <div className="wk-ui" aria-label={`${p.title} live dashboard output`}>
                <OutputDashboard kind={p.ui} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
