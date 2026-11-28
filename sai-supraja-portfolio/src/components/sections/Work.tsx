import { PROJECTS } from '@/lib/data';
import { Heading, SectionTag } from '../ui/SectionTag';
import WorkAccordion from './WorkAccordion';

const css = `
.wk-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px}
.wk-note{max-width:420px;color:var(--mute);font-size:15px}
.wk-list{display:flex;gap:10px;height:min(82svh,640px);margin-top:44px}
.wk-panel{position:relative;flex:1;min-width:0;border-radius:26px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;transition:flex 1s var(--ease),box-shadow .6s var(--ease);cursor:pointer;outline:none}
.wk-panel.open{flex:9;cursor:default;box-shadow:inset 0 0 0 1px var(--line),0 40px 70px -40px rgba(13,13,13,.35)}
.wk-panel:focus-visible{box-shadow:0 0 0 2px var(--ink)}
.wk-spine{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0;transition:opacity .4s var(--ease)}
.wk-panel.open .wk-spine{opacity:0;pointer-events:none}
.wk-spine .mono{font-size:12px;color:var(--mute)}
.wk-spine h3{writing-mode:vertical-rl;transform:rotate(180deg);font-size:18px;font-weight:700;letter-spacing:-.03em;white-space:nowrap}
.wk-plus{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(13,13,13,.2);transition:transform .6s var(--ease),background .3s}
.wk-panel:hover .wk-plus{transform:rotate(90deg);background:var(--ink);color:#fff}
.wk-open{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:24px;padding:clamp(20px,2.8vw,34px);opacity:0;pointer-events:none;transition:opacity .5s var(--ease) 0s}
.wk-panel.open .wk-open{opacity:1;pointer-events:auto;transition-delay:.3s}
.wk-info{display:flex;flex-direction:column;min-width:0;overflow:auto}
.wk-kick{font-family:var(--font-mono);font-size:11.5px;color:var(--indigo-ink);text-transform:uppercase;letter-spacing:.05em;font-weight:600}
.wk-info h3{margin-top:10px;font-size:clamp(24px,2.5vw,36px);font-weight:700;letter-spacing:-.04em;line-height:1.05}
.wk-impact{margin-top:10px;font-size:13.5px;font-weight:600;color:var(--emerald);display:flex;align-items:center;gap:6px}
.wk-desc{margin-top:12px;color:var(--ink-2);font-size:14.5px;line-height:1.55}
.wk-feats{margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:7px 14px;font-size:13px;color:var(--ink-2)}
.wk-feats li{padding-left:13px;position:relative}.wk-feats li::before{content:"";position:absolute;left:0;top:9px;width:6px;height:1.5px;background:var(--indigo)}
.wk-tech{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.wk-info .btn{margin-top:auto;align-self:flex-start}

/* Interactive Financial Output Dashboard Container */
.wk-ui{position:relative;border-radius:18px;background:#0e1220;color:#f8fafc;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 24px 48px -24px rgba(14,18,32,.55);overflow:hidden;clip-path:inset(0 100% 0 0 round 18px);transition:clip-path 1s var(--ease);display:flex;flex-direction:column;padding:16px}
.wk-panel.open .wk-ui{clip-path:inset(0 0 0 0 round 18px);transition-delay:.4s}
.db-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.1)}
.db-title{font-family:var(--font-mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#94a3b8}
.db-tabs{display:flex;gap:4px;background:rgba(255,255,255,.06);padding:3px;border-radius:999px}
.db-tab{font-family:var(--font-mono);font-size:10.5px;padding:3px 9px;border-radius:999px;color:#cbd5e1;transition:background .25s,color .25s}
.db-tab.on{background:#6366f1;color:#fff;font-weight:600}
.db-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.db-kpi{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px}
.db-kpi small{display:block;font-family:var(--font-mono);font-size:10px;color:#94a3b8;text-transform:uppercase}
.db-kpi b{display:block;margin-top:4px;font-size:18px;letter-spacing:-.03em;color:#fff}
.db-kpi span{display:block;margin-top:2px;font-family:var(--font-mono);font-size:10.5px}
.db-pos{color:#34d399}.db-neg{color:#fb7185}.db-warn{color:#fbbf24}
.db-panel{flex:1;margin-top:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;min-height:0}
.db-sub{font-family:var(--font-mono);font-size:10.5px;color:#94a3b8;display:flex;justify-content:space-between;margin-bottom:8px}
.db-bars{display:flex;align-items:flex-end;gap:8px;height:140px;padding-top:10px}
.db-bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;height:100%;justify-content:flex-end}
.db-bar-track{width:100%;height:110px;display:flex;align-items:flex-end;gap:3px;justify-content:center}
.db-bar{width:42%;border-radius:4px 4px 0 0;transition:height .45s var(--ease)}
.db-bar.b-bud{background:rgba(148,163,184,.35)}
.db-bar.b-act{background:linear-gradient(180deg,#34d399,#0ea5e9)}
.db-bar.b-risk{background:linear-gradient(180deg,#fb7185,#f59e0b)}
.db-bar-lbl{font-family:var(--font-mono);font-size:10px;color:#94a3b8}
.db-table{width:100%;border-collapse:collapse;font-family:var(--font-mono);font-size:11px;margin-top:4px}
.db-table th,.db-table td{padding:6px 6px;text-align:right;border-bottom:1px solid rgba(255,255,255,.07)}
.db-table th:first-child,.db-table td:first-child{text-align:left;color:#cbd5e1}
.db-table th{color:#94a3b8;font-weight:500}
.db-cell-hi{background:rgba(16,185,129,.22);color:#6ee7b7;border-radius:4px;font-weight:600}
.db-cell-lo{background:rgba(244,63,94,.2);color:#fda4af;border-radius:4px}
.db-foot{margin-top:10px;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:10px;color:#94a3b8}
.db-pill{padding:3px 8px;border-radius:999px;background:rgba(16,185,129,.15);color:#34d399}

@media (max-width:960px){
  .wk-list{flex-direction:column;height:auto}
  .wk-panel{flex:none;min-height:76px}
  .wk-panel.open{flex:none}
  .wk-spine{position:relative;flex-direction:row;padding:0 20px;height:76px}
  .wk-spine h3{writing-mode:horizontal-tb;transform:none;font-size:17px;flex:1;margin-left:14px;white-space:normal}
  .wk-panel.open .wk-spine{display:none}
  .wk-open{position:relative;grid-template-columns:1fr;display:none}
  .wk-panel.open .wk-open{display:grid}
  .wk-ui{min-height:360px}
}
`;

export default function Work() {
  return (
    <section id="work" className="sec" aria-labelledby="work-title" tabIndex={-1}>
      <style>{css}</style>
      <div className="wrap">
        <div className="wk-head">
          <div>
            <SectionTag id="work" />
            <Heading id="work-title" text="Financial models &" accent="dashboards." />
          </div>
          <p className="wk-note rv">
            Interactive output dashboards covering FP&amp;A variance analysis, 3-statement DCF valuation, credit/market risk KRI monitoring, and 13-week liquidity forecasting.
          </p>
        </div>
        <WorkAccordion projects={PROJECTS} />
      </div>
    </section>
  );
}
