import { KIDS } from '../data/kids.js';
import { href } from '../store.js';

const ordinal = (n) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');

export default function KidPicker() {
  return (
    <>
      <div>
        <h1 className="h1">Who are we looking at?</h1>
        <div className="sub">Pick a kid to see their path.</div>
      </div>
      <div className="kids">
        {KIDS.map((k) => (
          <a key={k.id} className="kid-card" href={href(k.id)}>
            <span className="initial" aria-hidden="true">{k.name[0]}</span>
            <span className="name">{k.name}</span>
            <span className="small">{ordinal(k.grade)} grade · Class of {k.classOf}</span>
            {!k.ready && <span className="tag">Coming soon</span>}
          </a>
        ))}
      </div>
    </>
  );
}

export function ComingSoon({ kid }) {
  return (
    <section className="card soon">
      <span className="tag">Coming soon</span>
      <h1 className="h1">{kid.name}</h1>
      <div className="sub">{ordinal(kid.grade)} grade · Class of {kid.classOf}</div>
      <p className="small" style={{ fontSize: 15, maxWidth: 520 }}>
        {kid.name}'s path is still to be set up. Once we add {kid.name}'s curriculum and MAP scores, this page will fill in with the same snapshot, subjects, route map and year plan.
      </p>
      <a className="pill primary" href={href('joshua')}>See Joshua's page</a>
    </section>
  );
}
