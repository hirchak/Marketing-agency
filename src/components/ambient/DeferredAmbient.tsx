import { createContext, lazy, Suspense, useContext, useEffect, useState, type ComponentProps, type ReactNode } from 'react';

const Atmosphere = lazy(() => import('./MotionAtmosphere'));
const Background = lazy(() => import('./AmbientBackground'));
const MotionEnabled = createContext(false);

export function AmbientProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      if (!preference.matches) {
        setEnabled(false);
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setEnabled(true));
      });
    }
    update();
    preference.addEventListener('change', update);
    return () => {
      preference.removeEventListener('change', update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <MotionEnabled.Provider value={enabled}>{children}</MotionEnabled.Provider>;
}

export function MotionAtmosphere() {
  return useContext(MotionEnabled) ? <Suspense fallback={null}><Atmosphere /></Suspense> : null;
}

export function AmbientBackground(props: ComponentProps<typeof Background>) {
  return useContext(MotionEnabled) ? <Suspense fallback={null}><Background {...props} /></Suspense> : null;
}
