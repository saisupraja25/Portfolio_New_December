import { EDUCATION } from '@/lib/data';
import { Heading, SectionTag } from '../ui/SectionTag';

const css = `
.ed{background:var(--card);border-block:1px solid var(--line)}
.ed-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px}
.ed-note{max-width:420px;color:var(--mute);font-size:15px}
.ed-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,2.5vw,28px);margin-top:48px}
.ed-card{position:relative;border-radius:26px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);padding:clamp(24px,3vw,36px);display:flex;flex-direction:column;gap:16px;transition:transform .6s var(--ease),box-shadow .6s var(--ease)}
.ed-card::before{content:"";position:absolute;left:24px;right:24px;top:0;height:3px;border-radius:0 0 4px 4px;background:var(--grad)}
.ed-card:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px rgba(99,102,241,.28),0 28px 54px -32px rgba(14,18,32,.35)}
.ed-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ed-lvl{font-family:var(--font-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);color:var(--indigo-ink);font-weight:600}
.ed-period{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
.ed-deg{font-size:clamp(22px,2.2vw,30px);font-weight:700;letter-spacing:-.035em;line-height:1.12;color:var(--ink)}
.ed-school{font-size:16px;font-weight:600;color:var(--ink-2)}
.ed-place{font-family:var(--font-mono);font-size:12px;color:var(--mute);margin-left:8px;font-weight:400}
.ed-hl{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.ed-hl li{position:relative;padding-left:16px;font-size:14.5px;color:var(--ink-2);line-height:1.55}
.ed-hl li::before{content:"";position:absolute;left:0;top:10px;width:7px;height:1.5px;background:var(--indigo)}
.ed-cw-wrap{margin-top:auto;padding-top:16px;border-top:1px dashed var(--line)}
.ed-cw-lbl{font-family:var(--font-mono);font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute);margin-bottom:10px}
.ed-cw{display:flex;flex-wrap:wrap;gap:7px}
.ed-cw span{font-size:12.5px;padding:4px 11px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink-2)}
@media (max-width:860px){.ed-grid{grid-template-columns:1fr}}
`;

export default function Education() {
  return (
    <section id="education" className="sec ed" aria-labelledby="edu-title" tabIndex={-1}>
      <style>{css}</style>
      <div className="wrap">
        <div className="ed-head">
          <div>
            <SectionTag id="education" />
            <Heading id="edu-title" text="Academic" accent="foundation." />
          </div>
          <p className="ed-note rv">
            Combining graduate data science training with an engineering degree—built for quantitative financial analysis, forecasting, and risk modeling.
          </p>
        </div>
        <div className="ed-grid">
          {EDUCATION.map((e, i) => (
            <article key={e.school} className="ed-card rv" style={{ ['--i' as string]: i }}>
              <div className="ed-top">
                <span className="ed-lvl">{e.level}</span>
                <span className="ed-period">{e.start} – {e.end}</span>
              </div>
              <div>
                <h3 className="ed-deg">{e.degree}</h3>
                <p className="ed-school">
                  {e.school}
                  <span className="ed-place">· {e.place}</span>
                </p>
              </div>
              <ul className="ed-hl">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="ed-cw-wrap">
                <p className="ed-cw-lbl">Key Quantitative &amp; Analytics Highlights</p>
                <div className="ed-cw">
                  {e.coursework.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
