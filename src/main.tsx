import { useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { loadProfile, saveProfile } from './data';
import Onboarding from './Onboarding';
import Dashboard from './Dashboard';
import './styles.css';

function Rail({ side, label, chibis }: { side: 'left' | 'right'; label: string; chibis: number[] }) {
  return (
    <aside className={`rail ${side}`} aria-hidden>
      <img className="vine" src={`/assets/vine-${side}.svg`} alt="" />
      {chibis.map((n, i) => <img key={n} className={`chibi c${i}`} src={`/assets/chibi${n}.png`} alt="" />)}
      <span className="tag">{label}</span>
    </aside>
  );
}

function App() {
  const [profile, setProfile] = useState(loadProfile);
  useEffect(() => saveProfile(profile), [profile]);
  const frame = (child: ReactNode) => (
    <div className="frame">
      <Rail side="left" label="流螢" chibis={[1, 2, 3]} />
      {child}
      <Rail side="right" label="FIREFLY" chibis={[3, 1, 2]} />
    </div>
  );
  return frame(profile.done
    ? <Dashboard profile={profile} />
    : <Onboarding profile={profile} onChange={setProfile} />);
}

createRoot(document.getElementById('root')!).render(<App />);
