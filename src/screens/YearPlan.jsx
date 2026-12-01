import { useState } from 'react';
import { GRADES, ROUTES, subjectSteps } from '../data/kids.js';
import { Step } from '../components/Shell.jsx';

export default function YearPlan({ kid, route, setRoute, writingChoice, onInfo }) {
  const startYear = 2026;
  const [hl, setHl] = useState(null);
  return (
    <>
      <div className="hero">
        <div>
          <h1 className="h1">Year plan</h1>
          <div className="sub">{GRADES[0]}th grade to graduation · tap any cell to learn about it</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
          <div className="seg" role="group" aria-label="Route">
            {ROUTES.map((r) => <button key={r.id} type="button" aria-pressed={r.id === route} onClick={() => setRoute(r.id)}>{r.label}</button>)}
          </div>
          <div className="key">
            <span><i className="sw" style={{ background: 'var(--el)', boxShadow: 'inset 0 0 0 2px var(--orange)' }} />This year</span>
            <span><i className="sw" style={{ background: 'var(--acc)' }} />Dual credit</span>
            <span><i className="sw" style={{ border: '1px dashed var(--sep)' }} />Open</span>
          </div>
        </div>
      </div>
      <section className="card plan-scroll">
        <div className="plan">
          <div />
          {GRADES.map((g, i) => (
            <div className={'yr' + (hl && hl.c === i ? ' hl' : '')} key={g}><b>Gr {g}</b>{startYear + i}–{String(startYear + i + 1).slice(2)}</div>
          ))}
          {kid.subjects.map((s) => (
            <div key={s.id} style={{ display: 'contents' }}>
              <div className={'rowname' + (hl && hl.r === s.id ? ' hl' : '')}>{s.name}</div>
              {subjectSteps(s, route, writingChoice).map((label, i) => (
                <div key={i} style={{ display: 'flex' }} onMouseEnter={() => setHl({ r: s.id, c: i })} onMouseLeave={() => setHl(null)}>
                  <Step label={label} grade={GRADES[i]} currentGrade={GRADES[0]} onInfo={onInfo} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <div className="small">Dual credit course names are placeholders until confirmed with a Lone Star–Montgomery advisor.</div>
    </>
  );
}
