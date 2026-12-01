import { GRADES, ROUTES, subjectSteps } from '../data/kids.js';
import { DECISIONS } from '../data/decisions.js';
import { usePersisted } from '../store.js';
import { Step } from '../components/Shell.jsx';

export default function Decision({ kid, decisionId, route, setRoute, writingChoice, setWritingChoice, onInfo }) {
  const d = DECISIONS[decisionId];
  const [notes, setNotes] = usePersisted(`notes:${kid.id}:${decisionId}`, '');
  if (!d) return <div className="card">That decision isn't here anymore.</div>;
  const subject = kid.subjects.find((s) => s.id === d.subjectId);
  const lean = d.lean[route];
  const chosen = writingChoice;

  return (
    <>
      <div className="hero">
        <div style={{ maxWidth: 720 }}>
          <div className="eyebrow">{d.eyebrow}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{d.title}</h1>
          <div className="sub">{d.summary}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
          <div className="seg" role="group" aria-label="Route">
            {ROUTES.map((r) => <button key={r.id} type="button" aria-pressed={r.id === route} onClick={() => setRoute(r.id)}>{r.label}</button>)}
          </div>
          <div className="lean">
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--acc)' }}>For this route</span>
            <span style={{ fontSize: 17, fontWeight: 700 }}>{lean[0]}</span>
            <span className="small">{lean[1]}</span>
          </div>
        </div>
      </div>

      <div className="compare">
        <div className="spacer" />
        {d.options.map((o) => {
          const steps = subjectSteps(subject, route, o.id);
          const isChosen = chosen === o.id;
          return (
            <div key={o.id} className={'opt' + (isChosen ? ' chosen' : '')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{o.name}</div>
                <button type="button" className={'pill small' + (isChosen ? ' primary' : '')} aria-pressed={isChosen}
                  onClick={() => setWritingChoice(isChosen ? null : o.id)}>
                  {isChosen ? 'Leaning this way ✓' : 'Lean this way'}
                </button>
              </div>
              <div className="small">{o.when}</div>
              <div className="steps">
                {steps.map((label, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--sub)' }}>Gr {GRADES[i]}</span>
                    <Step label={label} grade={GRADES[i]} currentGrade={GRADES[0]} onInfo={onInfo} isSwitch={label === 'New program'} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        {d.rows.map(([label, ...cells]) => (
          <div key={label} style={{ display: 'contents' }}>
            <div className="rowlabel">{label}</div>
            {cells.map(([v, note], i) => (
              <div key={i} className={'cell' + (chosen === d.options[i].id ? ' chosen' : '')}>
                <b>{v}</b><span className="small">{note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="grid-main">
        <label className="card notes" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="eyebrow">Notes for your review</span>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What did Joshua think after trying a sample lesson?" />
        </label>
        <div className="card">
          <div className="eyebrow">Try before deciding</div>
          <div className="small" style={{ marginTop: 6 }}>{d.tip}</div>
          <div className="small" style={{ marginTop: 10 }}>"Lean this way" updates the route map and year plan. You can change it anytime.</div>
        </div>
      </div>
    </>
  );
}
