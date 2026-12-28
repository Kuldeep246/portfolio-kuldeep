import { useSyncExternalStore } from 'react';

/** Below 900px the phone design is used. The CSS modules use the same query. */
const query = window.matchMedia('(max-width: 899.98px)');

function subscribe(onChange: () => void) {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export const usePhone = () => useSyncExternalStore(subscribe, () => query.matches);
