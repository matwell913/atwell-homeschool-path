import { useCallback, useEffect, useState } from 'react';
import { KIDS, JOSHUA } from './data/kids.js';
import { usePersisted, useHashPath } from './store.js';
import { TopBar, BackBar, InfoModal } from './components/Shell.jsx';
import KidPicker, { ComingSoon } from './screens/KidPicker.jsx';
import Home from './screens/Home.jsx';
import RouteMap from './screens/RouteMap.jsx';
import YearPlan from './screens/YearPlan.jsx';
import Decision from './screens/Decision.jsx';

const KID_DATA = { joshua: JOSHUA };

export default function App() {
  const [theme, setTheme] = usePersisted('theme', 'dark');
  const [routes, setRoutes] = usePersisted('routes', { joshua: JOSHUA.defaultRoute });
  const [writingChoice, setWritingChoice] = usePersisted('writing:joshua', null);
  const [info, setInfo] = useState(null);
  const parts = useHashPath();

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const closeInfo = useCallback(() => setInfo(null), []);

  const [kidId, view, param] = parts;
  const kidMeta = KIDS.find((k) => k.id === kidId);
  const kid = kidMeta && KID_DATA[kidId];
  const route = (kid && routes[kidId]) || 'assoc';
  const setRoute = (r) => setRoutes({ ...routes, [kidId]: r });
  const shared = { kid, route, setRoute, writingChoice, setWritingChoice, onInfo: setInfo, theme };

  let body;
  let bar = <TopBar kidId={kidMeta ? kidId : null} theme={theme} onToggleTheme={toggleTheme} />;
  if (!kidMeta) body = <KidPicker />;
  else if (!kid) body = <ComingSoon kid={kidMeta} />;
  else if (view === 'route-map') { bar = <BackBar kid={kid} theme={theme} onToggleTheme={toggleTheme} />; body = <RouteMap {...shared} />; }
  else if (view === 'plan') { bar = <BackBar kid={kid} theme={theme} onToggleTheme={toggleTheme} />; body = <YearPlan {...shared} />; }
  else if (view === 'decision') { bar = <BackBar kid={kid} theme={theme} onToggleTheme={toggleTheme} />; body = <Decision {...shared} decisionId={param} />; }
  else body = <Home {...shared} subjectId={view === 'subject' ? param : null} />;

  return (
    <div className="app">
      {bar}
      <main className="screen" key={parts.join('/') || 'home'} style={{ display: 'flex', flexDirection: 'column', gap: 'inherit' }}>
        {body}
      </main>
      <InfoModal info={info} currentGrade={kidMeta ? kidMeta.grade : 5} onClose={closeInfo} />
    </div>
  );
}
