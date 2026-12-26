// Figma asset links expire 7 days after 26 Dec 2026. Run once and commit public/assets.
import { mkdir, writeFile } from 'node:fs/promises';
const A = 'd8ebef2e-0c20-4ba2-b09c-1f0d54d9c957', B = '90304f98-5a0c-4e90-9183-00b55432e11c';
const files = {
  'firefly.png': [A,'62c2fb7773c668d2.png'], 'chibi1.png': [A,'e97348c0f0e8d2d5.png'],
  'chibi2.png': [A,'79acd80279234367.png'], 'chibi3.png': [A,'f7b17ef6af225f8b.png'],
  'sparkle.svg': [A,'ccac5dc5385d213f.svg'], 'vine-left.svg': [A,'8b9aae3664a70447.svg'],
  'vine-right.svg': [A,'9fab57953c559416.svg'], 'overview.svg': [A,'e76fdc7d568fdeee.svg'],
  'missions.svg': [A,'ffed396b1885e3b2.svg'], 'schedule.svg': [A,'60d39348bf47ce35.svg'],
  'rest.svg': [A,'fc6a01a9eeb05ea0.svg'], 'flame.svg': [A,'001aa4b8aef12ae9.svg'],
  'check.svg': [A,'a3c10b356914916e.svg'], 'send.svg': [A,'9e4cc8278b90f361.svg'],
  'check-option.svg': [B,'f41c1cd04e3146f1.svg'], 'arrow.svg': [B,'8f93302c3c20f87e.svg'],
};
await mkdir('public/assets', { recursive: true });
for (const [name, [id, file]] of Object.entries(files)) {
  const res = await fetch(`https://www.figma.com/api/mcp/asset/${id}/${file}`);
  if (!res.ok) { console.error('FAILED', name, res.status); process.exitCode = 1; continue; }
  await writeFile(`public/assets/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log('saved', name);
}
