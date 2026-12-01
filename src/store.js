import { useEffect, useState } from 'react';

// Settings saved on this device. (Syncing between Michael's and Amanda's
// devices comes later with a small shared backend.)
export function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem('ahp:' + key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem('ahp:' + key, JSON.stringify(value)); } catch { /* private mode etc. */ }
  }, [key, value]);
  return [value, setValue];
}

// Tiny hash router: #/joshua/plan → ['joshua', 'plan']
export function useHashPath() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => { setParts(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parts;
}

export const href = (...parts) => '#/' + parts.filter(Boolean).join('/');
