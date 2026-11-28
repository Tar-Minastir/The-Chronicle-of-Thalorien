/**
 * Settlement and landmark vignettes, and the artwork slots that can replace them.
 *
 * WHAT THIS IS: small original vector illustrations that stand in for a place on the map and in the
 * sidebar panel, chosen by the place's architectural character. They are artistic interpretation:
 * the documents name these places and say who lives there, but describe almost no architecture.
 *
 * ARTWORK PIPELINE (see docs/ART_ASSETS.md): every vignette, every panel scene and the terrain itself
 * can be replaced by a supplied image without touching coordinates or data. `useArtwork(url)` returns
 * the URL once the file is known to exist under /atlas-art/, and null otherwise, so the app falls back
 * to the vector work when no painting has been supplied.
 */
import { useEffect, useState } from 'react';

import { Vignette, type PlaceArt } from './vignetteArt';

export { Vignette, type PlaceArt };

/**
 * Which vignette a place gets. Keyed by gazetteer slug. Presentation only: changing an entry changes
 * a drawing, never a fact. The comment gives the reason for each choice.
 */
export const PLACE_ART: Record<string, PlaceArt> = {
  // Uchkeken
  'uchkeken': 'tree',            // the burnt stumps beyond the White Tree
  'heart-of-uchkeken': 'tree',   // the young White Tree; the ring of white stones
  'thornwall': 'thorn',          // three leagues of blossoming blackthorn
  'bough-house': 'bower',        // named only; a house among boughs is the name's reading
  // Elendrath and the Silverwood
  'elendrath': 'elven',          // realm of King Larendil and the Moon-Well
  'ithilmar': 'elven',           // Queen Aelindra's chamber, the Hall of Singers
  'greyfold': 'elven',           // woodwardens' watch under Captain Saelith
  'moon-well': 'well',           // the Moon-Well; moon-sister wells carry speech to it
  // Dwarf-holds and the forge
  'dun-ommar': 'dwarven',        // Haldrik's hall, the Anvil-stair
  'khazad-urbal': 'dwarven',     // hold of the Redseam dwarves, the Great Forge, under Kharûn
  'deep-anvil': 'anvil',         // the Deep Anvil "rings strong again"
  'deephold-gate': 'gate',       // "the bridge at Deephold"
  'hall-of-kings': 'hoard',      // the lair under Kharûn's peak, on Durvak's gold
  // Heights, passes and stones
  'kharun': 'peak',              // "under Kharûn's peak"
  'hirnost': 'peak',             // "the hall on its crown"
  'grey-step': 'crag',
  'teeth': 'crag',
  'three-cairns': 'cairns',      // the Three Cairns
  'toll-stone': 'stone',         // the Toll-stone on the road
  'cinder-gorge': 'gorge',       // narrow gorge, the ford, the old dwarf tower on its spur
  // Towns and villages
  'harrowmere': 'human',         // its north tower and map table
  'aranthal': 'human',           // river wards, the Weavers' Bridge
  'foxhollow': 'human',
  'sennhold': 'human',
  'willowford': 'hamlet',        // Willowford halflings
  // The three dark silences and the ice
  'taur-galen': 'ruin',          // the Green Flame gone out; a cold hearth
  'tirn-ostar': 'ruin',          // walls of names
  'ennor-luth': 'glade',         // the Singing Glade
  'silver-mere': 'mere',         // muddy, in the low fens; not a harbour
  'whispering-ice': 'ice',
};

const cache = new Map<string, Promise<boolean>>();

function exists(url: string): Promise<boolean> {
  let probe = cache.get(url);
  if (!probe) {
    probe = new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth > 0);
      img.onerror = () => resolve(false);
      img.src = url;
    });
    cache.set(url, probe);
  }
  return probe;
}

/**
 * Resolve to the first candidate URL where an image exists, else null (one probe per URL per session).
 * Accepts a single URL or a list of alternatives (the same slot in several formats).
 */
export function useArtwork(urls: string | readonly string[] | null): string | null {
  const [found, setFound] = useState<string | null>(null);
  const key = urls === null ? '' : typeof urls === 'string' ? urls : urls.join('|');
  useEffect(() => {
    setFound(null);
    if (!key || typeof Image === 'undefined') return;
    let alive = true;
    void (async () => {
      for (const url of key.split('|')) {
        if (await exists(url)) {
          if (alive) setFound(url);
          return;
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [key]);
  return found;
}

/**
 * Where the site is served from: "/" locally, "/The-Chronicle-of-Thalorien/" on GitHub Pages.
 * `import.meta.env` is absent when node scripts (tsx) import this module, hence the fallback.
 */
export const BASE_URL: string = import.meta.env?.BASE_URL ?? '/';

/** Painting sizes for each kind of slot (the briefs in artwork-guides/places-and-factions/ repeat them). */
export const ART_SLOTS = {
  place: { width: 512, height: 512 },
  panel: { width: 1200, height: 600 },
  faction: { width: 512, height: 768 },
} as const;

/** Every slot accepts these formats, tried in order. */
export const ART_EXTENSIONS = ['webp', 'png', 'jpg'] as const;
const each = (stem: string) => ART_EXTENSIONS.map((ext) => `${stem}.${ext}`);

export const artUrl = {
  /** Painted base map covering the whole 0..1000 world square. */
  world: `${BASE_URL}atlas-art/world.webp`,
  place: (slug: string) => each(`${BASE_URL}atlas-art/places/${slug}`),
  panel: (slug: string) => each(`${BASE_URL}atlas-art/panels/${slug}`),
  faction: (slug: string) => each(`${BASE_URL}atlas-art/factions/${slug}`),
};

/** Sidebar scene (2:1) for the selected place: the same motif, large, in a landscape. */
export function PanelScene({ art }: { art: PlaceArt | null }) {
  return (
    <svg className={`panel-scene ${art ?? 'plain'}`} viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration (artistic interpretation)">
      <defs>
        <linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="sky-a" /><stop offset="1" className="sky-b" /></linearGradient>
        <radialGradient id="ps-light" cx="0.5" cy="0.42" r="0.6"><stop offset="0" stopColor="#fff6d2" stopOpacity="0.75" /><stop offset="1" stopColor="#fff6d2" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="240" height="120" fill="url(#ps-sky)" />
      <path className="far" d="M0 78 L26 52 L44 66 L70 40 L96 68 L120 56 L150 72 L176 46 L204 68 L240 54 V120 H0 Z" />
      <rect width="240" height="120" fill="url(#ps-light)" />
      <path className="mid" d="M0 92 Q40 74 84 86 T170 84 T240 80 V120 H0 Z" />
      <g className="trees">
        {[14, 30, 46, 196, 212, 228, 62, 180].map((x, i) => <path key={i} d={`M${x} ${98 - (i % 3) * 3} q-9 -6 -4 -17 q4 -9 9 0 q5 11 -5 17 Z`} />)}
      </g>
      <path className="near" d="M0 104 Q60 94 120 100 T240 98 V120 H0 Z" />
      {art && <g transform="translate(120 101) scale(1.75)"><Vignette art={art} /></g>}
      <rect className="vignette-shade" width="240" height="120" />
    </svg>
  );
}
