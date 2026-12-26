// Mock data. Replace with API calls in the next phase.
export const STYLES = [
  ['Remembrance', 'Gentle and steady. I will remind you softly.'],
  ['Destruction', 'Bold sprints. I will push you through blockers.'],
  ['The Hunt', 'Precise focus. I will keep distractions away.'],
] as const;

export const TOPICS: Record<string, { mission: string; chip: string }> = {
  'Focus sessions': { mission: 'Deep work: design review', chip: 'Start a focus timer' },
  'Daily routines': { mission: 'Tidy your desk', chip: 'Plan my day' },
  'Rest and recovery': { mission: 'Walk outside, 20 minutes', chip: 'I need a break' },
  'Team missions': { mission: 'Check in with your team', chip: 'Show team missions' },
  'Reflection': { mission: 'Write down one win', chip: 'Help me reflect' },
};

export const stats = { streak: 9, focus: [3, 4, 2.5, 3.5, 3, 1.5, 1], bond: { level: 12, xp: 840, max: 1000 } };

export function missionsFor(topics: string[]) {
  const picked = topics.map(t => TOPICS[t].mission);
  const fill = ['Deep work: design review', 'Walk outside, 20 minutes'].filter(m => !picked.includes(m));
  const middle = [...picked, ...fill].slice(0, Math.max(2, picked.length));
  return ['Morning planning ritual', ...middle, 'Evening reflection'];
}

export type Profile = { name: string; style: string; topics: string[]; done: boolean };
const KEY = 'firefly.profile';
export function loadProfile(): Profile {
  const empty = { name: '', style: '', topics: [], done: false };
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return empty; }
}
export function saveProfile(p: Profile) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable */ }
}
