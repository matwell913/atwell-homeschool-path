import { GRADES, ROUTES, subjectSteps } from '../data/kids.js';
import { DECISIONS } from '../data/decisions.js';
import { href } from '../store.js';
import { Step } from '../components/Shell.jsx';

const BAR_MIN = 180, BAR_MAX = 250;

function Snapshot({ kid }) {
  return (
    <section className="card" aria-labelledby="snap">
      <div className="eyebrow" id="snap">Snapshot · {kid.mapDate}</div>
      <div className="map-grid">
        {kid.map.map((m) => (
          <div key={m.subject}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{m.subject}</span>
              <span className="muted">RIT {m.rit}</span>
            </div>
            <div className="big-num">{m.pct}<span>th percentile</span></div>
            {m.bars.map(([name, v, flag]) => {
              const color = flag === 'grow' ? 'var(--orange)' : m.tone === 'green' ? 'var(--green)' : 'var(--acc)';
              const w = Math.max(4, Math.round(((v - BAR_MIN) / (BAR_MAX - BAR_MIN)) * 100));
              return (
                <div className="bar-row" key={name}>
                  <span className="lbl">{name}{flag === 'grow' ? ' · next to grow' : ''}</span>
                  <span className="track"><i style={{ width: w + '%', background: color }} /></span>
                  <span className="num" style={{ color: flag === 'grow' ? 'var(--orange)' : 'var(--text)' }}>{v}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function Subjects({ kid }) {
  return (
    <section className="card" aria-labelledby="subj">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <div className="eyebrow" id="subj">Subjects this quarter</div>
        <span className="muted">Tap a subject to zoom in</span>
      </div>
      {kid.subjects.map((s) => (
        <a key={s.id} className="row-btn" href={href(kid.id, 'subject', s.id)}>
          <span className="name">{s.name}</span>
          <span className="mid">{s.now}</span>
          <span className={'status ' + s.status}>{s.status}</span>
          <span className="chev" aria-hidden="true">›</span>
        </a>
      ))}
    </section>
  );
}

export function SubjectDetail({ kid, subject, route, writingChoice, onInfo }) {
  const steps = subjectSteps(subject, route, writingChoice);
  return (
    <section className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <a className="pill small" href={href(kid.id)}>‹ All subjects</a>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>{subject.name}</h2>
        <span className={'status ' + subject.status}>{subject.status}</span>
      </div>
      <div className="eyebrow">Path, {GRADES[0]}th grade to graduation · {ROUTES.find((r) => r.id === route).label}</div>
      <div className="steps">
        {steps.map((label, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="muted">Gr {GRADES[i]}</span>
            <Step label={label} grade={GRADES[i]} currentGrade={GRADES[0]} onInfo={onInfo} />
          </div>
        ))}
      </div>
      <p className="small" style={{ marginTop: 18, fontSize: 14 }}>{subject.note}</p>
      <button type="button" className="pill small" style={{ color: 'var(--acc)', marginTop: 4 }} onClick={() => onInfo({ label: subject.now, grade: GRADES[0] })}>
        About {subject.now} ›
      </button>
    </section>
  );
}

function Decisions({ kid, writingChoice }) {
  return (
    <section className="card" aria-labelledby="dec">
      <div className="eyebrow" id="dec">Open decisions</div>
      {kid.decisions.length === 0 && <div className="small">Nothing to decide right now.</div>}
      {kid.decisions.map((q) => {
        const d = DECISIONS[q.id];
        const chosen = q.id === 'writing' && writingChoice ? d.options.find((o) => o.id === writingChoice) : null;
        return (
          <a key={q.id} className="item" href={href(kid.id, 'decision', q.id)}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{q.title} ›</div>
            <div className="small">{chosen ? 'Leaning: ' + chosen.name : q.text}</div>
            <div style={{ marginTop: 6, fontSize: 13, fontWeight: 600, color: 'var(--acc)' }}>Compare options</div>
          </a>
        );
      })}
    </section>
  );
}

function Focus({ kid }) {
  return (
    <section className="card" aria-labelledby="foc">
      <div className="eyebrow" id="foc">Next quarter focus</div>
      {kid.focus.map((f) => <div className="focus" key={f}>{f}</div>)}
    </section>
  );
}

function Views({ kid }) {
  return (
    <section className="card" aria-labelledby="views">
      <div className="eyebrow" id="views">Views</div>
      <div className="tiles">
        <a className="tile" href={href(kid.id, 'route-map')}><span style={{ fontSize: 14, fontWeight: 600 }}>Route map</span><span className="small">Strands to college</span></a>
        <a className="tile" href={href(kid.id, 'plan')}><span style={{ fontSize: 14, fontWeight: 600 }}>Year plan</span><span className="small">Grade by grade</span></a>
      </div>
    </section>
  );
}

// Each kid's home is a list of sections, so kids can have different layouts later.
const SECTIONS = { snapshot: Snapshot, subjects: Subjects, decisions: Decisions, focus: Focus, views: Views };
const DEFAULT_LAYOUT = { main: ['snapshot', 'subjects'], side: ['decisions', 'focus', 'views'] };

export default function Home({ kid, route, setRoute, writingChoice, subjectId, onInfo }) {
  const layout = kid.layout || DEFAULT_LAYOUT;
  const subject = subjectId && kid.subjects.find((s) => s.id === subjectId);
  const render = (id) => {
    if (id === 'subjects' && subject) return <SubjectDetail key="detail" kid={kid} subject={subject} route={route} writingChoice={writingChoice} onInfo={onInfo} />;
    const C = SECTIONS[id];
    return C ? <C key={id} kid={kid} writingChoice={writingChoice} /> : null;
  };
  return (
    <>
      <div className="hero">
        <div>
          <div className="eyebrow">{kid.quarter}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{kid.name}</h1>
          <div className="sub">{kid.meta}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
          <span className="eyebrow">Route</span>
          <div className="seg" role="group" aria-label="Route">
            {ROUTES.map((r) => <button key={r.id} type="button" aria-pressed={r.id === route} onClick={() => setRoute(r.id)}>{r.label}</button>)}
          </div>
        </div>
      </div>
      <div className="grid-main">
        <div className="stack">{layout.main.map(render)}</div>
        <div className="stack">{layout.side.map(render)}</div>
      </div>
    </>
  );
}
