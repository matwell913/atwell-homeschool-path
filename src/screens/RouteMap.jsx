import { useEffect, useRef, useState } from 'react';
import { GRADES, ROUTES, SUBJECT_COLORS, subjectSteps } from '../data/kids.js';

// Layout is drawn on a 1360-wide grid, then stretched to fill the screen.
const BASE_W = 1360, H = 610;
const BX = [90, 240, 390, 540, 710, 860, 1010, 1160];
const END = { x: 1290, y: 288 };
const laneY = (i) => 60 + i * 76;
const ZONES = { assoc: [785, 1235], some: [1085, 1235], hs: null };
const FORKS = [
  { id: null, label: 'Undecided' },
  { id: 'eiw', label: 'Essentials in Writing' },
  { id: 'hake', label: 'Hake in the fall' },
];

function strandPath(y, sx) {
  const x = (v) => (v * sx).toFixed(1);
  const wob = (i) => (i % 2 ? 8 : -8);
  const tail = y === END.y ? `L${x(END.x)} ${END.y}` : `C${x(1230)} ${y} ${x(1230)} ${END.y} ${x(END.x)} ${END.y}`;
  return `M${x(20)} ${y} C${x(200)} ${y + wob(0)} ${x(380)} ${y + wob(1)} ${x(560)} ${y} S${x(960)} ${y + wob(0)} ${x(1160)} ${y} ${tail}`;
}

function useWidth(ref) {
  const [w, setW] = useState(BASE_W);
  useEffect(() => {
    if (!ref.current) return undefined;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

export default function RouteMap({ kid, route, setRoute, writingChoice, theme, onInfo }) {
  const [focus, setFocus] = useState(null);
  const [hover, setHover] = useState(null);
  const [fork, setFork] = useState(writingChoice || null);
  const [zoom, setZoom] = useState(1);
  const boxRef = useRef(null);
  const boxW = useWidth(boxRef);
  const sx = Math.max(1, boxW / zoom / BASE_W);
  const W = BASE_W * sx;
  const X = (v) => v * sx;
  const colors = SUBJECT_COLORS[theme];
  const lit = hover || focus;
  const zone = ZONES[route];
  const end = ROUTES.find((r) => r.id === route).end;
  const milestones = kid.milestones(route);

  return (
    <>
      <div className="hero">
        <div>
          <h1 className="h1">Route map</h1>
          <div className="sub">Pick a route and watch the strands change. Hover a strand to trace it; tap any step to learn about it.</div>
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
        <div className="legend" role="group" aria-label="Focus a subject" onMouseLeave={() => setHover(null)}>
          {kid.subjects.map((s) => (
            <button key={s.id} type="button" aria-pressed={focus === s.id} className={lit && lit !== s.id ? 'dim' : ''}
              onMouseEnter={() => setHover(s.id)} onClick={() => setFocus(focus === s.id ? null : s.id)}>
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

      <div className="map-box" ref={boxRef}>
        <div style={{ width: W * zoom, height: H * zoom }}>
          <div className="map-canvas" style={{ width: W, height: H, transform: `scale(${zoom})` }}>
            {zone && (
              <>
                <div style={{ position: 'absolute', left: X(zone[0]), top: 24, width: X(zone[1]) - X(zone[0]), height: 520, borderRadius: 16, background: 'var(--zone)', border: '1px dashed var(--zone-b)', transition: 'left .35s ease, width .35s ease' }} />
                <div style={{ position: 'absolute', left: X(zone[0]) + 12, top: 548, fontSize: 11, fontWeight: 600, color: 'var(--acc)', transition: 'left .35s ease' }}>Dual credit at Lone Star</div>
              </>
            )}
            {GRADES.map((g, i) => (
              <div key={g} style={{ position: 'absolute', left: X(BX[i]) - 40, top: 4, width: 80, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--sub)' }}>Gr {g}</div>
            ))}
            <div style={{ position: 'absolute', left: X(END.x) - 40, top: 4, width: 80, textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--acc)' }}>College</div>
            <div style={{ position: 'absolute', left: X(BX[0]), top: 30, height: 520, borderLeft: '2px dashed var(--orange)' }} />
            <div style={{ position: 'absolute', left: X(BX[0]) + 8, top: 26, fontSize: 11, fontWeight: 700, color: 'var(--orange)' }}>Now</div>

            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
              {kid.subjects.map((s, i) => (
                <g key={s.id}>
                  <path d={strandPath(laneY(i), sx)} pathLength="1" className="strand" fill="none" stroke={colors[s.id]}
                    strokeWidth={lit === s.id ? 6 : 4} strokeLinecap="round" strokeOpacity={lit && lit !== s.id ? 0.12 : 0.85}
                    style={{ animationDelay: i * 0.06 + 's' }} />
                  <path d={strandPath(laneY(i), sx)} fill="none" stroke="transparent" strokeWidth="22" style={{ cursor: 'pointer', pointerEvents: 'stroke' }}
                    onMouseEnter={() => setHover(s.id)} onMouseLeave={() => setHover(null)} onClick={() => setFocus(focus === s.id ? null : s.id)} />
                </g>
              ))}
              <circle cx={X(END.x)} cy={END.y} r="15" fill="var(--card)" stroke="var(--acc)" strokeWidth="4" />
            </svg>

            {kid.subjects.map((s, li) => subjectSteps(s, route, fork).map((label, i) => {
              const dc = label.startsWith('DC '), dim = lit && lit !== s.id, now = i === 0;
              return (
                <button key={s.id + i} type="button" className={'node' + (dc ? ' dc' : '')} title={label}
                  onMouseEnter={() => setHover(s.id)} onMouseLeave={() => setHover(null)}
                  onClick={() => onInfo({ label, grade: GRADES[i] })}
                  style={{ left: X(BX[i]) - 60, top: laneY(li) - 15, border: now ? '2px solid var(--orange)' : `1.5px solid ${colors[s.id]}`, background: dc ? colors[s.id] : undefined, opacity: dim ? 0.25 : 1, animationDelay: 0.3 + i * 0.05 + 's' }}>
                  {label === 'Choose' ? 'Choose…' : label}
                </button>
              );
            }))}

            <div style={{ position: 'absolute', left: X(END.x) - 58, top: 316, width: 116, fontSize: 12, lineHeight: 1.35, textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--acc)' }}>{end[0]}</div>
              <div style={{ marginTop: 4, color: 'var(--sub)' }}>{end[1]}</div>
            </div>
            {milestones.map((m) => (
              <div key={m.label} style={{ position: 'absolute', left: X(BX[GRADES.indexOf(m.grade)]) - 60, top: 572, width: 120, textAlign: 'center', fontSize: 11, fontWeight: 500, borderRadius: 10, padding: '6px 0', background: 'var(--el)', transition: 'left .35s ease' }}>{m.label}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
