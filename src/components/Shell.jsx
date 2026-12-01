import { useEffect } from 'react';
import { KIDS } from '../data/kids.js';
import { describe } from '../data/catalog.js';
import { href } from '../store.js';

export function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export function TopBar({ kidId, theme, onToggleTheme, right }) {
  return (
    <header className="topbar">
      <a className="brand" href={href()}><span className="brand-mark" aria-hidden="true" />Atwell Path</a>
      {kidId && (
        <nav className="seg" aria-label="Choose a kid">
          {KIDS.map((k) => (
            <a key={k.id} href={href(k.id)} className="seg-link" aria-current={k.id === kidId ? 'page' : undefined}
              style={{ height: 36, padding: '0 18px', borderRadius: 10, fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', textDecoration: 'none',
                background: k.id === kidId ? 'var(--el)' : 'transparent', color: k.id === kidId ? 'var(--text)' : 'var(--sub)' }}>
              {k.name}
            </a>
          ))}
        </nav>
      )}
      <div className="topbar-right">
        {right}
        <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <MoonIcon />
        </button>
      </div>
    </header>
  );
}

export function BackBar({ kid, theme, onToggleTheme, children }) {
  return (
    <header className="topbar">
      <a className="pill" href={href(kid.id)}>‹ {kid.name}</a>
      <div className="topbar-right">
        {children}
        <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <MoonIcon />
        </button>
      </div>
    </header>
  );
}

export function Seg({ options, value, onChange, label }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

// Step chip for any curriculum/course label. Tapping opens its description.
export function Step({ label, grade, currentGrade, onInfo, className = '', isSwitch }) {
  const dc = label.startsWith('DC ');
  const open = ['Choose', 'Deciding', 'New program'].includes(label);
  const cls = ['step', dc && 'dc', open && 'open', grade === currentGrade && !open && 'now', isSwitch && 'switch', className].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} onClick={() => onInfo({ label, grade })} title={label}>
      {label === 'Choose' ? 'Choose…' : label}
    </button>
  );
}

export function InfoModal({ info, currentGrade, onClose }) {
  useEffect(() => {
    if (!info) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [info, onClose]);
  if (!info) return null;
  const d = describe(info.label, info.grade, currentGrade);
  const meta = (d.meta || []).filter((m) => m.v);
  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="info-title" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <span className="eyebrow">{d.kind}</span>
          <button type="button" className="close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <h2 id="info-title">{d.title}</h2>
        <span className="tag">{d.tag}</span>
        <p className="body">{d.body}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {meta.map((m) => <div className="meta" key={m.k}><span>{m.k}</span><span>{m.v}</span></div>)}
        </div>
      </div>
    </div>
  );
}
