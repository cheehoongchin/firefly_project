import { useEffect, useState } from 'react';
import { STYLES, TOPICS, type Profile } from './data';

export default function Onboarding({ profile, onChange }: { profile: Profile; onChange: (p: Profile) => void }) {
  const [step, setStep] = useState(() => (profile.name.trim() && profile.style ? 3 : 1));
  const [greeted, setGreeted] = useState(profile.name.trim());
  const name = profile.name.trim();
  useEffect(() => { const t = setTimeout(() => setGreeted(name), 600); return () => clearTimeout(t); }, [name]);
  const set = (patch: Partial<Profile>) => onChange({ ...profile, ...patch });
  const ready = step === 1 || (step === 2 ? !!(name && profile.style) : profile.topics.length > 0);
  const bubble = [
    "Hello! I'm Firefly. From now on, I'll be your assistant. Let me show you around, it only takes a minute.",
    greeted ? `${greeted}... that's a lovely name. Now, how would you like me to support you?`
      : "First, may I know what to call you? And choose the style you'd like me to work in.",
    "Almost there. Tell me what you'd like help with. I will tailor your dashboard around it.",
  ][step - 1];

  return (
    <main className="onboarding">
      <figure className="portrait"><img src="/assets/firefly.png" alt="Firefly" /><figcaption>FIREFLY</figcaption></figure>
      <form onSubmit={e => {
        e.preventDefault();
        if (!ready) return;
        if (step < 3) setStep(step + 1); else set({ name, done: true });
      }}>
        <div className="progress">{[1, 2, 3].map(n => <i key={n} className={n <= step ? 'on' : ''} />)}<span>{step}/3</span></div>
        <p className="bubble" aria-live="polite">{bubble}</p>
        {step === 1 && <>
          <h1>Let me light <em>your way</em>.</h1>
          <ul className="perks">{['Plan your day and track habits', 'Gentle reminders, never pressure', 'A companion who stays by your side'].map(t => <li key={t}>{t}</li>)}</ul>
        </>}
        {step === 2 && <>
          <label className="caps" htmlFor="name">Your name</label>
          <input id="name" className="name" placeholder="Trailblazer" maxLength={30} autoFocus value={profile.name} onChange={e => set({ name: e.target.value })} />
          <fieldset><legend className="caps">Assistant style</legend>
            {STYLES.map(([title, text]) => (
              <button type="button" key={title} className="option" aria-pressed={profile.style === title} onClick={() => set({ style: title })}>
                <b>{title}</b><small>{text}</small>
                {profile.style === title && <img src="/assets/check-option.svg" alt="" />}
              </button>
            ))}
          </fieldset>
        </>}
        {step === 3 && <div className="chips">
          {Object.keys(TOPICS).map(t => {
            const on = profile.topics.includes(t);
            return <button type="button" key={t} aria-pressed={on} onClick={() => set({ topics: on ? profile.topics.filter(x => x !== t) : [...profile.topics, t] })}>{t}</button>;
          })}
        </div>}
        <div className="actions">
          {step > 1 && <button type="button" className="back" onClick={() => setStep(step - 1)}>Back</button>}
          <button className="primary" disabled={!ready}>{step === 3 ? 'Start with Firefly' : 'Continue'}<img src="/assets/arrow.svg" alt="" /></button>
        </div>
      </form>
    </main>
  );
}
