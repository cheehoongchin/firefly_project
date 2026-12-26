import { useState } from 'react';
import { TOPICS, missionsFor, stats, type Profile } from './data';

export default function Dashboard({ profile }: { profile: Profile }) {
  const missions = missionsFor(profile.topics);
  const [done, setDone] = useState<string[]>([missions[0]]);
  const [draft, setDraft] = useState('');
  const [chat, setChat] = useState<{ mine: boolean; text: string }[]>([]);
  const hour = new Date().getHours();
  const greeting = `Good ${hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}`;
  const pct = Math.round((done.length / missions.length) * 100);
  const open = missions.filter(m => !done.includes(m));
  const max = Math.max(...stats.focus, 1);
  const send = (text: string) => {
    if (!text.trim()) return;
    setChat(c => [...c, { mine: true, text }, { mine: false, text: "I've noted that. Full replies arrive with the next update." }]);
    setDraft('');
  };

  return (
    <>
      <nav className="sidebar">
        <div className="brand"><img src="/assets/firefly.png" alt="" />Firefly</div>
        {['Overview', 'Missions', 'Schedule', 'Rest'].map((label, i) => (
          <button key={label} disabled={i > 0} aria-current={i === 0 ? 'page' : undefined} title={i ? 'Coming soon' : undefined}>
            <img src={`/assets/${label.toLowerCase()}.svg`} alt="" />{label}
          </button>
        ))}
        <div className="style-card">
          <span className="caps">Style</span><strong>{profile.style}</strong>
          <small>Bond Lv. {stats.bond.level} · {stats.bond.xp} / {stats.bond.max}</small>
          <progress value={stats.bond.xp} max={stats.bond.max} />
        </div>
      </nav>
      <main className="dashboard">
        <header>
          <div><span className="caps">{greeting}</span><h1>Welcome back, <em>{profile.name}</em></h1></div>
          <span className="streak"><img src="/assets/flame.svg" alt="" />{stats.streak} day streak</span>
        </header>
        <div className="grid">
          <section className="card today">
            <h2 className="caps">Today</h2>
            <div><i className="ring" style={{ background: `conic-gradient(#2f9d7e ${pct}%, #d9e6e1 0)` }} />
              <p><strong>{pct}%</strong><small>{done.length}/{missions.length} done</small></p></div>
          </section>
          <section className="card focus">
            <h2 className="caps">Focus this week<b>{stats.focus.reduce((a, b) => a + b, 0)} hrs</b></h2>
            <ol>{stats.focus.map((h, i) => <li key={i} title={`${h} hrs`}><i style={{ height: `${(h / max) * 90}px` }} />{'MTWTFSS'[i]}</li>)}</ol>
          </section>
          <section className="card missions">
            <h2 className="caps">Missions</h2>
            {missions.map(m => {
              const on = done.includes(m);
              return <button key={m} aria-pressed={on} onClick={() => setDone(on ? done.filter(x => x !== m) : [...done, m])}>
                <i>{on && <img src="/assets/check.svg" alt="" />}</i>{m}</button>;
            })}
          </section>
          <section className="card quote"><h2 className="caps">Firefly says</h2><blockquote>"Even a small spark can light the way."</blockquote></section>
          <section className="card chat">
            <div className="hero"><img src="/assets/firefly.png" alt="Firefly" /><span>Online, ready to help</span></div>
            <div className="log" aria-live="polite">
              <p className="bubble">{greeting}, {profile.name}! {open.length
                ? `You have ${open.length} mission${open.length > 1 ? 's' : ''} left today. Shall we begin with "${open[0]}"?`
                : 'All missions are done. Time to rest.'}</p>
              {chat.map((m, i) => <p key={i} className={m.mine ? 'bubble mine' : 'bubble'}>{m.text}</p>)}
            </div>
            <div className="shortcuts">{profile.topics.map(t => <button key={t} onClick={() => send(TOPICS[t].chip)}>{TOPICS[t].chip}</button>)}</div>
            <form onSubmit={e => { e.preventDefault(); send(draft); }}>
              <input aria-label="Message Firefly" placeholder="Ask Firefly anything..." value={draft} onChange={e => setDraft(e.target.value)} />
              <button aria-label="Send"><img src="/assets/send.svg" alt="" /></button>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}
