import { useState } from 'react';
import { GRADES, ROUTES, SUBJECT_COLORS, subjectSteps } from '../data/kids.js';

const X = [90, 240, 390, 540, 710, 860, 1010, 1160];
const END = { x: 1290, y: 288 };
const laneY = (i) => 60 + i * 76;
const ZONES = { assoc: [785, 1235], some: [1085, 1235], hs: null };
const FORKS = [
  { id: null, label: 'Undecided' },
  { id: 'eiw', label: 'Essentials in Writing' },
  { id: 'hake', label: 'Hake in the fall' },
];

function strandPath(y) {
  const wob = (i) => (i % 2 ? 8 : -8);
  const tail = y === END.y ? `L${END.x} ${END.y}` : `C1230 ${y} 1230 ${END.y} ${END.x} ${END.y}`;
  return `M20 ${y} C200 ${y + wob(0)} 380 ${y + wob(1)} 560 ${y} S960 ${y + wob(0)} 1160 ${y} ${tail}`;
}

export default function RouteMap({ kid, route, setRoute, writingChoice, theme, onInfo }) {
  const [focus, setFocus] = useState(null);
  const [fork, setFork] = useState(writingChoice || null);
  const [zoom, setZoom] = useState(1);
  const colors = SUBJECT_COLORS[theme];
  const zone = ZONES[route];
  const end = ROUTES.find((r) => r.id === route).end;
  const milestones = kid.milestones(route);

  return (
    <>
      <div className="hero">
        <div>
          <h1 className="h1">Route map</h1>
          <div className="sub">Pick a route and watch the strands change. Tap any step to learn about it.</div>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Route</div>
            <div className="seg" role="group" aria-label="Route">
              {ROUTES.map((r) => <button key={r.id} type="button" aria-pressed={r.id === route} onClick={() => setRoute(r.id)}>{r.label}</button>)}
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Writing fork · preview</div>
            <div className="seg" role="group" aria-label="Writing program preview">
              {FORKS.map((f) => <button key={f.label} type="button" aria-pressed={f.id === fork} onClick={() => setFork(f.id)}>{f.label}</button>)}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="legend" role="group" aria-label="Focus a subject">
          {kid.subjects.map((s) => (
            <button key={s.id} type="button" aria-pressed={focus === s.id} className={focus && focus !== s.id ? 'dim' : ''}
              onClick={() => setFocus(focus === s.id ? null : s.id)}>
              <span className="dot" style={{ background: colors[s.id] }} />{s.name}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="icon-btn" aria-label="Zoom out" onClick={() => setZoom(Math.max(0.6, +(zoom - 0.2).toFixed(1)))}>−</button>
          <button type="button" className="pill" style={{ fontSize: 13 }} onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
          <button type="button" className="icon-btn" aria-label="Zoom in" onClick={() => setZoom(Math.min(1.6, +(zoom + 0.2).toFixed(1)))}>+</button>
        </div>
      </div>

      <div className="map-box">
        <div style={{ width: 1360 * zoom, height: 610 * zoom }}>
          <div className="map-canvas" style={{ transform: `scale(${zoom})` }}>
            {zone && (
              <>
                <div style={{ position: 'absolute', left: zone[0], top: 24, width: zone[1] - zone[0], height: 520, borderRadius: 16, background: 'var(--zone)', border: '1px dashed var(--zone-b)' }} />
                <div style={{ position: 'absolute', left: zone[0] + 12, top: 548, fontSize: 11, fontWeight: 600, color: 'var(--acc)' }}>Dual credit at Lone Star</div>
              </>
            )}
            {GRADES.map((g, i) => (
              <div key={g} style={{ position: 'absolute', left: X[i] - 40, top: 4, width: 80, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--sub)' }}>Gr {g}</div>
            ))}
            <div style={{ position: 'absolute', left: 1250, top: 4, width: 80, textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--acc)' }}>College</div>
            <div style={{ position: 'absolute', left: 90, top: 30, height: 520, borderLeft: '2px dashed var(--orange)' }} />
            <div style={{ position: 'absolute', left: 98, top: 26, fontSize: 11, fontWeight: 700, color: 'var(--orange)' }}>Now</div>

            <svg width="1360" height="610" viewBox="0 0 1360 610" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
              {kid.subjects.map((s, i) => (
                <path key={s.id} d={strandPath(laneY(i))} fill="none" stroke={colors[s.id]} strokeWidth="4" strokeLinecap="round"
                  strokeOpacity={focus && focus !== s.id ? 0.15 : 0.85} />
              ))}
              <circle cx={END.x} cy={END.y} r="15" fill="var(--card)" stroke="var(--acc)" strokeWidth="4" />
            </svg>

            {kid.subjects.map((s, li) => subjectSteps(s, route, fork).map((label, i) => {
              const dc = label.startsWith('DC '), dim = focus && focus !== s.id, now = i === 0;
              return (
                <button key={s.id + i} type="button" className={'node' + (dc ? ' dc' : '')} title={label}
                  onClick={() => onInfo({ label, grade: GRADES[i] })}
                  style={{ left: X[i] - 60, top: laneY(li) - 15, border: now ? '2px solid var(--orange)' : `1.5px solid ${colors[s.id]}`, background: dc ? colors[s.id] : undefined, opacity: dim ? 0.25 : 1 }}>
                  {label === 'Choose' ? 'Choose…' : label}
                </button>
              );
            }))}

            <div style={{ position: 'absolute', left: 1236, top: 316, width: 116, fontSize: 12, lineHeight: 1.35, textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--acc)' }}>{end[0]}</div>
              <div style={{ marginTop: 4, color: 'var(--sub)' }}>{end[1]}</div>
            </div>
            {milestones.map((m) => (
              <div key={m.label} style={{ position: 'absolute', left: X[GRADES.indexOf(m.grade)] - 60, top: 572, width: 120, textAlign: 'center', fontSize: 11, fontWeight: 500, borderRadius: 10, padding: '6px 0', background: 'var(--el)' }}>{m.label}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
