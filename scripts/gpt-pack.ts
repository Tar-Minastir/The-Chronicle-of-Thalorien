/**
 * CLI: a ready-to-send package for an image generator (ChatGPT or similar).
 *
 *   npm run art:briefs && npm run art:pack
 *
 * Writes artwork-guides/gpt-pack/:
 *   README.md                       how to use it, in order
 *   style-reference.png             the approved Uchkeken painting, to attach for style
 *   regions/<region>/prompt.txt     + layout-guide.png (the region's artwork guide)
 *   places/<slug>.txt               map-icon prompt and panel-scene prompt for one place
 *   factions/<slug>.txt             banner prompt for one faction
 *
 * Prompts carry only what the documents say (quoted) and what the atlas draws (its own descriptions). Any
 * "suggested look" is labelled as interpretation. Nothing here is sent anywhere: the files are for the user.
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ART_REGIONS, regionSize } from '../src/atlas/regions';

const root = process.cwd();
const guides = join(root, 'artwork-guides');
const out = join(guides, 'gpt-pack');
const briefs = JSON.parse(await readFile(join(guides, 'places-and-factions', 'briefs.json'), 'utf8'));

type Quote = { file: string; line: number; text: string };
type PlaceBrief = { slug: string; name: string; geoKind: string; tier: number; motif: string | null; quotes: Quote[] };
type FactionBrief = { slug: string; name: string; quotes: Quote[] };

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** Keep the lines that are about the subject: those naming it near the start. Long inventory lines are dropped. */
const relevant = (name: string, quotes: Quote[], max = 3) => {
  const bare = fold(name.replace(/^the\s+/i, ''));
  // Short descriptive lines over long session-log summaries: a painter needs the look, not the plot.
  return quotes
    .filter((q) => { const at = fold(q.text).indexOf(bare); return at >= 0 && at <= 80 && q.text.length <= 240; })
    .sort((x, y) => x.text.length - y.text.length)
    .slice(0, max);
};
const quoteLines = (qs: Quote[]) => qs.map((q) => `- "${q.text}" (${q.file}, line ${q.line})`).join('\n');

/** Plain-language reading of each vector motif: interpretation, labelled as such in the prompt. */
const LOOK: Record<string, string> = {
  elven: 'slender pale-stone elven halls with tall pointed spires among silver-barked trees',
  dwarven: 'a dwarven hall-gate carved into a mountain face, square pillars, forge-light inside, smoke rising',
  human: 'a walled town of stone and timber with one tall tower and red-tiled roofs',
  ruin: 'a broken, roofless stone hall, fallen columns, moss, a cold hearth',
  tree: 'a young luminous white tree in a ring of white stones, amid fire-blackened stumps',
  peak: 'a high grey peak with snow on its crown',
  glade: 'an open glade ringed by old trees, a low stone at its centre, soft drifting motes of light',
  mere: 'a muddy, still mere in low fenland with reed-beds (no harbour, no boats, no docks)',
  ice: 'a glacier tongue with blue crevasses',
  thorn: 'a long hedge-wall of blossoming blackthorn',
  bower: 'a small house sheltered among great boughs',
  well: 'an old stone well-head beneath a pale crescent moon, a simple shrine arch behind it',
  crag: 'a stepped crag of grey stone',
  cairns: 'three stone cairns on a low rise',
  anvil: 'a great iron anvil on a stone dais, faint glow of the forge',
  stone: 'a tall weathered standing stone beside a road, carved with marks',
  gorge: 'a narrow river gorge between cliffs, an old dwarf tower on a rock spur above',
  gate: 'an arched gate cut into rock with a stone bridge before it',
  hoard: 'a dark lair-door under a mountain peak, a glint of gold inside',
  hamlet: 'a little riverside hamlet of round green doors set in grassy hills, by a ford',
};
const KIND: Record<string, string> = { settlement: 'settlement', site: 'landmark', region: 'region', water: 'body of water', route: 'road' };
const SPECIAL: Record<string, string> = {
  'uchkeken': 'Keep it fire-scarred: burnt stumps and scorched earth around the young White Tree.',
  'heart-of-uchkeken': 'Keep the land around it fire-scarred.',
  'silver-mere': 'a muddy, still mere in low fens. It is not a harbour: no village on its shore, no pier, quay, boats or houses on the water.',
};

/** Where a guide pixel lies, in words ("the top-right corner", "the lower middle"), so a generator cannot move it. */
const where = ([x, y]: [number, number], img: { width: number; height: number }) => {
  const fx = x / img.width, fy = y / img.height;
  const edge = (f: number) => f <= 0.06 || f >= 0.94;
  const h = fx < 0.34 ? 'left' : fx > 0.66 ? 'right' : 'middle';
  const v = fy < 0.34 ? 'top' : fy > 0.66 ? 'bottom' : 'middle';
  if (edge(fx) && edge(fy)) return `exactly at the ${v}-${h} corner, only its edge inside the picture`;
  if (edge(fx) || edge(fy)) return `right on the ${edge(fy) ? v : h} edge, ${v === 'middle' ? '' : `${v} `}${h === 'middle' ? 'centre' : h}`;
  return v === 'middle' && h === 'middle' ? 'in the centre' : `in the ${v === 'middle' ? '' : v + ' '}${h === 'middle' ? 'middle' : h} part`;
};
const hasHeart =(m: { anchors: { id: string }[] }) => m.anchors.some((a) => a.id === 'location:heart-of-uchkeken');
const STYLE ='Realistic epic fantasy painting, rich detail, warm late-afternoon light, seen from high above at a three-quarter angle, in the style of the attached style reference.';
const NEVER = 'Do not paint any text, letters, labels, signatures, frames or borders. Do not add armies, soldiers, heraldic banners, or extra named buildings. There is only one White Tree in the world, at the heart of Uchkeken: do not paint any other glowing white tree, and no burnt forest outside the area the guide marks.';

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'regions'), { recursive: true });
await mkdir(join(out, 'places'), { recursive: true });
await mkdir(join(out, 'factions'), { recursive: true });
const ref = join(root, 'public', 'atlas-art', 'regions', 'uchkeken-region.png');
if (existsSync(ref)) await copyFile(ref, join(out, 'style-reference.png'));
// A second reference without the White Tree, for regions where generators kept copying it from the first.
const alt = join(root, 'public', 'atlas-art', 'regions', 'east-region.webp');
if (existsSync(alt)) await copyFile(alt, join(out, 'style-reference-no-tree.webp'));

// ---- regions (all but the painted centre)
const regionRows: string[] = [];
for (const region of ART_REGIONS.filter((r) => r.id !== 'uchkeken-region')) {
  const dir = join(guides, region.id);
  const m = JSON.parse(await readFile(join(dir, 'region-manifest.json'), 'utf8'));
  const size = regionSize(region);
  const landscape = size.width >= size.height;
  const shape = landscape ? 'landscape 3:2 (1536 × 1024)' : 'portrait 2:3 (1024 × 1536)';
  const places = m.anchors.filter((a: { kind: string }) => a.kind === 'settlement' || a.kind === 'site').map((a: { name: string; kind: string }) => `${a.name} (${KIND[a.kind]})`);
  const areas = m.anchors.filter((a: { kind: string }) => a.kind === 'region' || a.kind === 'water').map((a: { name: string }) => a.name);
  const terrain = [...m.terrainRegions, ...m.ridgelines, ...m.rivers, ...m.lakes]
    .filter((f: { canon: string }) => f.canon === 'atlas-interpretation')
    .map((f: { description: string }) => `- ${f.description}`);
  const proposed = [...m.terrainRegions, ...m.ridgelines, ...m.rivers, ...m.lakes, ...m.pointFeatures]
    .filter((f: { canon: string; name: string | null }) => f.canon === 'proposed-atlas-addition' && f.name)
    .map((f: { name: string }) => f.name);
  const prompt = [
    `${STYLE}`,
    '',
    `Paint one region of a fantasy world map: "${region.title}". Shape: ${shape}.`,
    '',
    'LAYOUT: the attached "layout-guide.png" is an exact plan. Keep every river, lake, mountain ridge, forest, ice field and waste exactly where it is, at the same proportions. Paint the places it marks as small, detailed settlements or landmarks at their marked spots.',
    '',
    'The painting will be blended with neighbouring paintings, so keep the land continuous right up to all four edges: no vignette, no fade, no border, no sky.',
    '',
    places.length ? `Places marked on the guide: ${places.join(', ')}.` : 'No settlements are marked here: paint open country only.',
    areas.length ? `Named areas on the guide: ${areas.join(', ')}.` : '',
    '',
    terrain.length ? `What the atlas draws here (from its notes):\n${terrain.join('\n')}` : '',
    proposed.length ? `\nShown in magenta on the guide (atlas additions, not campaign canon): paint them as ordinary landscape: ${proposed.join(', ')}.` : '',
    ...m.anchors
      .filter((a: { id: string }) => SPECIAL[a.id.replace('location:', '')])
      .map((a: { name: string; id: string; pixel: [number, number] }) => `\n${a.name} (${where(a.pixel, m.image)} of the guide): ${SPECIAL[a.id.replace('location:', '')]}`),
    hasHeart(m) ? '' : '\nThis region does not contain the White Tree or the burnt forest of Uchkeken: paint neither here.',
    '',
    NEVER,
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
  await mkdir(join(out, 'regions', region.id), { recursive: true });
  await writeFile(join(out, 'regions', region.id, 'prompt.txt'), prompt + '\n', 'utf8');
  await copyFile(join(dir, 'artwork-guide.png'), join(out, 'regions', region.id, 'layout-guide.png'));
  regionRows.push(`| ${region.title} | \`regions/${region.id}/\` | ${landscape ? '1536 × 1024' : '1024 × 1536'} | \`public/atlas-art/regions/${region.id}.png\` |`);
}

// ---- places
const placeRows: string[] = [];
for (const p of briefs.places as PlaceBrief[]) {
  const qs = relevant(p.name, p.quotes);
  const look = p.motif ? LOOK[p.motif] : null;
  const facts = qs.length ? `What the campaign record says (paint only what this establishes; everything else is your free, plausible interpretation):\n${quoteLines(qs)}` : 'The campaign record names this place but does not describe how it looks: keep it plausible and modest.';
  const body = (shapeLine: string, framing: string, save: string) => [
    STYLE, '', `Subject: ${p.name}, a ${KIND[p.geoKind] ?? p.geoKind}. ${shapeLine}`, framing,
    look ? `Suggested look (an interpretation, not canon): ${look}.` : '', SPECIAL[p.slug] ?? '', '', facts, '', NEVER, `People, if any, are tiny and incidental.`, '', `Save as: ${save}`,
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
  const text = [
    `=== 1. MAP ICON for ${p.name} ===`,
    body('Square 1:1 (1024 × 1024), TRANSPARENT background.', 'Show the place alone as a detailed miniature, as if cut out of a painted map: centred, its base at the bottom edge, no ground beyond a small patch beneath it, no sky.', `public/atlas-art/places/${p.slug}.png`),
    '',
    `=== 2. PANEL SCENE for ${p.name} ===`,
    body('Landscape 3:2 (1536 × 1024), full scene, no transparency.', 'Show the place in its surroundings, the main subject in the centre third.', `public/atlas-art/panels/${p.slug}.png`),
  ].join('\n');
  await writeFile(join(out, 'places', `${p.slug}.txt`), text + '\n', 'utf8');
  placeRows.push(`| ${p.name} | \`places/${p.slug}.txt\` | ${qs.length ? `${qs.length} quoted line${qs.length > 1 ? 's' : ''}` : 'named only'} |`);
}

// ---- factions
const factionRows: string[] = [];
for (const f of briefs.factions as FactionBrief[]) {
  const text = [
    STYLE, '',
    `Subject: a hanging banner (gonfalon on a crossbar) for the faction "${f.name}". Portrait 2:3 (1024 × 1536), TRANSPARENT background, the banner alone, centred.`,
    'The campaign record describes no heraldry for it: the device and colours are free interpretation. Keep it simple, readable when small, and avoid real-world symbols.',
    '', `What the campaign record says about the faction (for mood only):\n${quoteLines(f.quotes.slice(0, 3))}`, '',
    'Do not paint any text, letters or signatures on or around the banner.', '',
    `Save as: public/atlas-art/factions/${f.slug}.png`,
  ].join('\n');
  await writeFile(join(out, 'factions', `${f.slug}.txt`), text + '\n', 'utf8');
  factionRows.push(`| ${f.name} | \`factions/${f.slug}.txt\` |`);
}

const readme = `# Image-generator pack: The Chronicle of Thalorien

Everything here is meant to be sent to an image generator such as ChatGPT. Regenerate with
\`npm run art:briefs && npm run art:pack\` after the campaign documents change.

## How to use it

1. **Start each chat by attaching \`style-reference.png\`** (the approved Uchkeken painting) and saying:
   "Match this painting's style for every image in this chat."
   For a **region**, attach \`style-reference-no-tree.webp\` instead: generators copy the White Tree from the
   first reference, and there is only one White Tree in the world (at the heart of Uchkeken).
2. **One image per request.** Open the prompt file, copy all of it, and paste it.
   - For a **region**, also attach that folder's \`layout-guide.png\`. It fixes where everything goes, which is
     what keeps the map's markers on top of the right painted places.
   - A place file holds **two prompts**: the map icon (square, transparent) and the panel scene (landscape).
     Send them as two separate requests.
3. **Download as PNG** and save it at the path on the prompt's last line ("Save as: …"), inside the project.
   The app picks it up on the next reload, with no code changes. To put it on the live site, tell Claude to
   commit and push.
4. If an image adds things the prompt forbids (text, armies, banners with emblems), ask for a fix or regenerate.

## Sizes

ChatGPT makes three shapes: square 1024 × 1024, landscape 1536 × 1024 and portrait 1024 × 1536. Every prompt
asks for one of these; the app scales the image to its slot. Icons and banners need a **transparent background**:
if the PNG comes back with a solid background, ask "make the background transparent".

## Regions (${regionRows.length})

| Region | Folder | Size | Save as |
|---|---|---|---|
${regionRows.join('\n')}

The Uchkeken centre is already painted. Outer regions reach under it; that part is hidden by the centre painting.

## Places (${placeRows.length})

| Place | Prompt file | Record |
|---|---|---|
${placeRows.join('\n')}

## Factions (${factionRows.length})

| Faction | Prompt file |
|---|---|
${factionRows.join('\n')}

## Rules carried by every prompt

- Paint only what the quoted lines establish; the rest is plausible interpretation, never new canon
  (no armies, borders, named heraldry, extra named buildings or new places).
- Uchkeken stays fire-scarred around the young White Tree. The Silver Mere is not a harbour.
- No characters or portraits (the Character Appearance Registry does not exist yet).
`;
await writeFile(join(out, 'README.md'), readme, 'utf8');
console.log(`gpt-pack: ${regionRows.length} regions, ${placeRows.length} places, ${factionRows.length} factions -> ${out}`);
