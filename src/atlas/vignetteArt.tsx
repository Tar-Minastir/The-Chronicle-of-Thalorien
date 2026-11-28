/**
 * The vector place illustrations ("vignettes"): small engraved-and-tinted drawings in the manner of an
 * illuminated atlas. Each is drawn around (0,0) with its base on y = 0, about 46 units wide.
 *
 * Artistic interpretation, chosen from what the documents say about each place (see PLACE_ART in
 * vignettes.tsx for the reason per place). They add no facts: no extra buildings with a story, no
 * armies, no heraldry. A supplied painting (artwork-guides/places-and-factions/BRIEFS.md) replaces them.
 *
 * Shading convention: `.shade` darkens the side away from the light (light from the upper left),
 * `.hi` lifts the lit faces, `.win` are lit windows, `.ink` is the engraved line work.
 */
import type { ReactElement } from 'react';

export type PlaceArt =
  | 'elven' | 'dwarven' | 'human' | 'ruin' | 'tree' | 'peak' | 'glade' | 'mere' | 'ice'
  | 'thorn' | 'bower' | 'well' | 'crag' | 'cairns' | 'anvil' | 'stone' | 'gorge' | 'gate' | 'hoard' | 'hamlet';

const Ground = ({ rx = 23, ry = 4.6 }: { rx?: number; ry?: number }) => <ellipse className="ground" cx="0" cy="1" rx={rx} ry={ry} />;

/** A small conifer or broadleaf, for framing. */
const Tree = ({ x, h = 12, kind = 'pine', silver = false }: { x: number; h?: number; kind?: 'pine' | 'leaf'; silver?: boolean }) =>
  kind === 'pine' ? (
    <g className={`tree-s${silver ? ' silver' : ''}`}>
      <path className="canopy" d={`M${x} ${-h} L${x + h * 0.32} ${-h * 0.45} H${x + h * 0.18} L${x + h * 0.42} 0 H${x - h * 0.42} L${x - h * 0.18} ${-h * 0.45} H${x - h * 0.32} Z`} />
      <path className="shade" d={`M${x} ${-h} L${x + h * 0.32} ${-h * 0.45} H${x + h * 0.18} L${x + h * 0.42} 0 H${x} Z`} />
    </g>
  ) : (
    <g className={`tree-s${silver ? ' silver' : ''}`}>
      <path className="trunk-s" d={`M${x} 0 V${-h * 0.45}`} />
      <ellipse className="canopy" cx={x} cy={-h * 0.62} rx={h * 0.4} ry={h * 0.42} />
      <path className="shade" d={`M${x + h * 0.4} ${-h * 0.62} A${h * 0.4} ${h * 0.42} 0 0 1 ${x} ${-h * 0.2} Q${x + h * 0.25} ${-h * 0.5} ${x + h * 0.08} ${-h * 1.02} A${h * 0.4} ${h * 0.42} 0 0 1 ${x + h * 0.4} ${-h * 0.62} Z`} />
    </g>
  );

/** A rising wisp of smoke or steam. */
const Smoke = ({ x, y, h = 12 }: { x: number; y: number; h?: number }) => (
  <path className="smoke" d={`M${x} ${y} q${-3} ${-h * 0.3} 0 ${-h * 0.55} t${1} ${-h * 0.45}`} />
);

const ART: Record<PlaceArt, () => ReactElement> = {
  // Elendrath, Ithilmar, Greyfold: slender spired halls among silver trees.
  elven: () => (
    <g className="vignette elven">
      <Ground rx={25} />
      <Tree x={-21} h={15} kind="leaf" silver /><Tree x={21} h={13} kind="leaf" silver />
      <path className="stone" d="M-15 0 V-14 L-12.5 -21 L-10 -14 V0 Z M10 0 V-12 L12.5 -18.5 L15 -12 V0 Z" />
      <path className="shade" d="M-12.5 -21 L-10 -14 V0 H-12.5 Z M12.5 -18.5 L15 -12 V0 H12.5 Z" />
      <path className="stone" d="M-10 0 V-17 H-4 V0 Z M4 0 V-15 H10 V0 Z" />
      <path className="roof" d="M-11 -17 L-7 -29 L-3 -17 Z M3 -15 L7 -26 L11 -15 Z" />
      <path className="shade" d="M-7 -29 L-3 -17 H-7 Z M7 -26 L11 -15 H7 Z" />
      <path className="stone" d="M-4.5 0 V-24 H4.5 V0 Z" />
      <path className="shade" d="M1.5 -24 H4.5 V0 H1.5 Z" />
      <path className="roof" d="M-6 -24 L0 -44 L6 -24 Z" />
      <path className="shade" d="M0 -44 L6 -24 H0 Z" />
      <path className="hi" d="M-4.5 -24 L0 -40 L-1.2 -24 Z" />
      <path className="win" d="M-1.2 -19 V-15.5 Q0 -17.5 1.2 -15.5 V-19 Q0 -21 -1.2 -19 Z M-8 -12 V-9 Q-7 -10.6 -6 -9 V-12 Q-7 -13.6 -8 -12 Z M6 -10.5 V-7.5 Q7 -9.1 8 -7.5 V-10.5 Q7 -12.1 6 -10.5 Z" />
      <path className="door" d="M-2 0 V-6 Q0 -9.5 2 -6 V0 Z" />
      <path className="ink" d="M-15 -14 H-10 M10 -12 H15 M-10 -17 H-4 M4 -15 H10 M-4.5 -24 H4.5 M0 -44 V-49" />
      <path className="pennon" d="M0 -49 L6 -47.4 L0 -45.8 Z" />
      <path className="ink faint" d="M-22 1 Q0 5 22 1" />
    </g>
  ),
  // Dun Ommar, Khazad-Ûrbal: a carved hall-gate in the mountain's face, forge-light within, smoke above.
  dwarven: () => (
    <g className="vignette dwarven">
      <path className="rock" d="M-26 0 L-19 -16 L-12 -12 L-3 -34 L5 -22 L10 -27 L18 -14 L26 0 Z" />
      <path className="rock dark" d="M-3 -34 L5 -22 L10 -27 L18 -14 L26 0 H4 L1 -18 Z" />
      <path className="snow" d="M-3 -34 L-6.5 -26.5 L-3.5 -27.5 L-1.5 -24.5 L1 -27.5 Z M10 -27 L8 -23 L10.5 -24 L12.5 -22 Z" />
      <path className="ink faint" d="M-19 -16 L-15 -8 M-3 -34 L-6 -20 M10 -27 L12 -16 M18 -14 L16 -6" />
      <path className="stone" d="M-15 0 V-14 H15 V0 Z" />
      <path className="shade" d="M6 -14 H15 V0 H6 Z" />
      <path className="stone dark" d="M-17 -14 H17 V-17 H13 V-19.5 H9 V-17 H4 V-19.5 H-4 V-17 H-9 V-19.5 H-13 V-17 H-17 Z" />
      <path className="stone" d="M-13 0 V-11 H-9.5 V0 Z M9.5 0 V-11 H13 V0 Z" />
      <path className="ink" d="M-13 -11 H-9.5 M9.5 -11 H13 M-12.4 -3 H-10 M10 -3 H12.4" />
      <path className="gate" d="M-6 0 V-8 Q0 -14 6 -8 V0 Z" />
      <path className="fire" d="M-4 0 V-7 Q0 -11.5 4 -7 V0 Z" opacity="0.55" />
      <path className="ink" d="M-6 -8 Q0 -14 6 -8 M0 -13.2 V-11 M-3.6 -12.2 L-3 -10 M3.6 -12.2 L3 -10" />
      <path className="win" d="M-8 -12 H-6.6 V-10 H-8 Z M6.6 -12 H8 V-10 H6.6 Z" />
      <path className="stair" d="M-8 0 H8 L9 2 H-9 Z" />
      <Smoke x={-11} y={-17} h={14} /><Smoke x={11} y={-17} h={11} />
    </g>
  ),
  // Harrowmere, Aranthal, Foxhollow, the Sennhold: a walled town, a tall tower, roofs and smoke.
  human: () => (
    <g className="vignette human">
      <Ground rx={25} />
      <path className="timber" d="M-20 -7 V-12 L-16 -16 L-12 -12 V-7 Z M12 -7 V-11 L16 -15 L20 -11 V-7 Z M-11 -7 V-10 L-8 -13 L-5 -10 V-7 Z" />
      <path className="roof" d="M-21 -12 L-16 -17 L-11 -12 Z M11 -11 L16 -16 L21 -11 Z M-12 -10 L-8 -14 L-4 -10 Z" />
      <path className="shade" d="M-16 -17 L-11 -12 H-16 Z M16 -16 L21 -11 H16 Z" />
      <path className="stone" d="M-22 0 V-8 H-19.5 V-10 H-17 V-8 H-14 V-10 H-11.5 V-8 H11.5 V-10 H14 V-8 H17 V-10 H19.5 V-8 H22 V0 Z" />
      <path className="shade" d="M8 -8 H22 V0 H8 Z" />
      <path className="stone" d="M-5 0 V-25 H5 V0 Z" />
      <path className="shade" d="M2 -25 H5 V0 H2 Z" />
      <path className="stone dark" d="M-6 -25 H6 V-28 H4 V-29.5 H2 V-28 H-2 V-29.5 H-4 V-28 H-6 Z" />
      <path className="roof" d="M-5.5 -29.5 L0 -39 L5.5 -29.5 Z" />
      <path className="shade" d="M0 -39 L5.5 -29.5 H0 Z" />
      <path className="win" d="M-1 -21 H1 V-18 H-1 Z M-1 -14 H1 V-11 H-1 Z M-17.5 -10.5 H-16 V-9 H-17.5 Z M15.5 -9.5 H17 V-8 H15.5 Z" />
      <path className="door" d="M-2.2 0 V-5 Q0 -8 2.2 -5 V0 Z" />
      <path className="ink" d="M-22 -8 H22 M-5 -25 H5 M0 -39 V-44" />
      <path className="pennon" d="M0 -44 L6 -42.4 L0 -40.8 Z" />
      <Smoke x={-16} y={-17} h={10} />
    </g>
  ),
  // Taur-Galen, Tirn Ostar: a broken hall, fallen columns, a cold hearth.
  ruin: () => (
    <g className="vignette ruin">
      <Ground rx={24} />
      <path className="stone" d="M-19 0 V-18 L-16 -21 L-14 -16 V0 Z M-9 0 V-27 L-6 -30 L-4 -24 L-2 -28 V0 Z M4 0 V-20 L6.5 -23 L8 -18 V0 Z" />
      <path className="shade" d="M-16 -21 L-14 -16 V0 H-16 Z M-4 -24 L-2 -28 V0 H-4 Z M6.5 -23 L8 -18 V0 H6.5 Z" />
      <path className="stone dark" d="M10 0 V-13 Q15 -21 20 -13 V0 H17 V-11 Q15 -14.5 13 -11 V0 Z" />
      <path className="stone" d="M-14 -16 Q-11.5 -21 -9 -18" fill="none" />
      <path className="stone" d="M-22 0 L-12 -3 L-10 -1 L-20 2 Z M11 1 L21 -1 L22 1 L12 3 Z" />
      <path className="ink" d="M-12 -12 Q-9 -16 -6 -13 M-24 0 H24 M-6 -20 V-17 M-17 -11 l1 2" />
      <path className="hearth" d="M-2 0 V-3 H3 V0 Z" />
      <path className="ash" d="M-1 -3 Q0.5 -5 2 -3" />
      <path className="moss" d="M-19 -6 q3 -1 5 1 M-9 -13 q3 -2 7 0 M4 -7 q2 -1.5 4 0 M10 -4 q2 -1.5 4 0" />
    </g>
  ),
  // Uchkeken and its heart: the young White Tree in its ring of white stones, burnt stumps around.
  tree: () => (
    <g className="vignette tree">
      <ellipse className="glow" cx="0" cy="-21" rx="25" ry="22" />
      <ellipse className="ground scorched" cx="0" cy="1.5" rx="25" ry="5" />
      <path className="stump" d="M-22 1 V-6 L-20.5 -9 L-19.5 -5 V1 Z M18 1 V-8 L19.5 -11 L20.5 -6 V1 Z M-15 2 V-3 L-14 -5 L-13 -3 V2 Z M14 2.5 V-2 L15 -4 L16 -2 V2.5 Z" />
      <g className="ring">{[-11, -7, -3, 3, 7, 11].map((x, i) => <ellipse key={i} cx={x} cy={1.5 + Math.abs(x) * 0.08} rx="1.6" ry="1.1" />)}</g>
      <path className="trunk" d="M-2.6 0 Q-1.6 -9 -4 -14 M2.6 0 Q1.6 -9 4 -14 M-2.6 0 H2.6" />
      <path className="bough" d="M0 -8 V-31 M0 -14 Q-9 -17 -15 -26 M0 -14 Q9 -17 15 -26 M0 -20 Q-7 -25 -9 -35 M0 -20 Q7 -25 9 -35 M-7 -19 Q-14 -18 -19 -21 M7 -19 Q14 -18 19 -21" />
      <g className="blossom">
        {[[-15, -26], [15, -26], [-9, -35], [9, -35], [-19, -21], [19, -21], [0, -32], [-5, -29], [5, -29], [-12, -31], [12, -31], [-11, -22], [11, -22], [-3, -36], [3, -36], [-16, -30], [16, -30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 2.4 : 2.9} />)}
      </g>
    </g>
  ),
  // Kharûn, Hirnost: a high snow-capped peak.
  peak: () => (
    <g className="vignette peak">
      <path className="rock" d="M-25 0 L-11 -22 L-5 -16 L3 -37 L12 -19 L16 -23 L25 0 Z" />
      <path className="rock dark" d="M3 -37 L12 -19 L16 -23 L25 0 H7 L5 -15 Z" />
      <path className="snow" d="M3 -37 L-1.5 -26 L1.5 -27.5 L3.5 -23.5 L6.5 -27 L9 -25 Z M-11 -22 L-14.5 -16.5 L-11 -17.5 L-8 -18 Z M16 -23 L14 -19.5 L16.5 -20.2 L18 -18.5 Z" />
      <path className="ink faint" d="M3 -37 L0 -20 L-3 -10 M12 -19 L10 -8 M-11 -22 L-12 -10 M16 -23 L18 -12" />
      <path className="scree" d="M-20 0 L-15 -4 L-10 0 M10 0 L14 -3 L19 0" />
    </g>
  ),
  // Ennor-Lûth, the Singing Glade: a ring of trees round an open glade, a low stone at its heart.
  glade: () => (
    <g className="vignette glade">
      <Ground rx={24} ry={5.5} />
      <Tree x={-19} h={16} kind="leaf" /><Tree x={-11} h={19} kind="leaf" /><Tree x={11} h={18} kind="leaf" /><Tree x={19} h={15} kind="leaf" />
      <ellipse className="sward" cx="0" cy="0.5" rx="9" ry="2.6" />
      <path className="stone" d="M-2.6 0 V-6 Q0 -9 2.6 -6 V0 Z" />
      <path className="shade" d="M0.5 -8 Q2.6 -7.4 2.6 -6 V0 H0.5 Z" />
      <g className="motes">{[[-5, -14], [4, -17], [0, -22], [-7, -20], [7, -12]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.9" />)}</g>
    </g>
  ),
  // The Silver Mere: a muddy mere in low fens, reed-beds; no harbour, no boats.
  mere: () => (
    <g className="vignette mere">
      <ellipse className="mud" cx="0" cy="-2" rx="24" ry="9.5" />
      <ellipse className="water murky" cx="0" cy="-3" rx="19" ry="7" />
      <path className="hi" d="M-12 -6 q4 -1.6 8 0 M2 -7 q3 -1.2 6 0" />
      <path className="ink" d="M-11 -2 q2.5 -2.2 5 0 t5 0 t5 0 M-5 1.5 q2.5 -2.2 5 0 t5 0" />
      <path className="reed" d="M-22 -3 V-13 M-20 -2 V-16 M-18 -2 V-11 M-16 -1 V-14 M17 -4 V-14 M19 -3 V-12 M21 -3 V-15" />
      <path className="reed-head" d="M-20 -16 v2.4 M-16 -14 v2.4 M21 -15 v2.4" />
    </g>
  ),
  // The Whispering Ice: a glacier tongue, crevasses, blue shadow.
  ice: () => (
    <g className="vignette ice">
      <path className="snow" d="M-24 0 L-15 -17 L-8 -8 L0 -27 L9 -10 L15 -18 L24 0 Z" />
      <path className="ice-shade" d="M0 -27 L9 -10 L15 -18 L24 0 H5 L2 -12 Z" />
      <path className="ink" d="M0 -27 L1.5 -11 M-15 -17 L-13 -5 M15 -18 L14 -6 M-22 0 H22" />
      <path className="crevasse" d="M-10 -3 l3 -2 l2 1.5 M3 -4 l2.5 -2.5 l2 2 M10 -2 l2 -1.5" />
    </g>
  ),
  // The Thornwall: three leagues of blossoming blackthorn.
  thorn: () => (
    <g className="vignette thorn">
      <Ground rx={25} ry={4} />
      <path className="hedge" d="M-24 0 Q-24 -9 -18 -10 Q-15 -15 -9 -12 Q-5 -17 0 -13 Q5 -17 9 -12 Q15 -15 18 -10 Q24 -9 24 0 Z" />
      <path className="shade" d="M-24 0 Q-12 -4 0 -2 Q12 -4 24 0 Z" />
      <path className="ink" d="M-20 -4 l-2 -2 M-12 -6 l1 -2.5 M-4 -5 l-1.5 -2 M5 -6 l2 -2 M14 -5 l-1 -2.5 M21 -4 l2 -2" />
      <g className="blossom">{[-19, -14, -9, -4, 1, 6, 11, 16, 20, -16, -6, 4, 14].map((x, i) => <circle key={i} cx={x} cy={i < 9 ? -9 - (i % 3) * 1.6 : -5.5} r="1.5" />)}</g>
    </g>
  ),
  // The Bough-House: a house among boughs (the name only; the documents do not describe it).
  bower: () => (
    <g className="vignette bower">
      <Ground rx={22} />
      <path className="trunk-s" d="M-14 0 Q-12 -14 -16 -26 M14 0 Q12 -14 16 -26" />
      <path className="canopy" d="M-22 -18 Q-20 -32 -6 -30 Q0 -36 6 -30 Q20 -32 22 -18 Q14 -22 0 -21 Q-14 -22 -22 -18 Z" />
      <path className="shade" d="M0 -21 Q14 -22 22 -18 Q20 -32 6 -30 Q4 -25 0 -21 Z" />
      <path className="timber" d="M-9 0 V-11 L0 -18 L9 -11 V0 Z" />
      <path className="shade" d="M0 -18 L9 -11 V0 H3 V-12 Z" />
      <path className="roof" d="M-11 -11 L0 -19.5 L11 -11 Q0 -14 -11 -11 Z" />
      <path className="door" d="M-2 0 V-6 Q0 -8.5 2 -6 V0 Z" />
      <path className="win" d="M-6 -8 h2 v2 h-2 Z M4 -8 h2 v2 h-2 Z" />
    </g>
  ),
  // The Moon-Well: a stone well-head under a crescent moon, a shrine arch behind.
  well: () => (
    <g className="vignette well">
      <Ground rx={20} />
      <path className="stone" d="M-11 0 V-16 Q0 -28 11 -16 V0 H8 V-15 Q0 -24 -8 -15 V0 Z" />
      <path className="shade" d="M8 0 V-15 Q4 -20 0 -20.6 Q6 -22 11 -16 V0 Z" />
      <ellipse className="stone" cx="0" cy="-3" rx="7.5" ry="2.6" />
      <path className="stone" d="M-7.5 -3 V0 Q0 2.6 7.5 0 V-3" />
      <ellipse className="water" cx="0" cy="-3" rx="5.5" ry="1.6" />
      <path className="moon" d="M3 -33 A6 6 0 1 1 -3 -26 A4.6 4.6 0 1 0 3 -33 Z" />
      <path className="ink" d="M-5 -1 V0.6 M0 -0.4 V1.4 M5 -1 V0.6" />
    </g>
  ),
  // The Grey Step, the Teeth: a stepped crag of grey stone.
  crag: () => (
    <g className="vignette crag">
      <path className="rock" d="M-23 0 L-18 -8 L-11 -9 L-8 -18 L0 -19 L4 -28 L12 -27 L16 -15 L21 -12 L23 0 Z" />
      <path className="rock dark" d="M4 -28 L12 -27 L16 -15 L21 -12 L23 0 H6 L8 -17 Z" />
      <path className="hi" d="M-18 -8 L-11 -9 L-12 -7 Z M-8 -18 L0 -19 L-1 -17 Z M4 -28 L12 -27 L10 -25.5 Z" />
      <path className="ink faint" d="M-11 -9 V-2 M0 -19 L-1 -8 M12 -27 L11 -16" />
      <path className="scree" d="M-21 0 L-17 -3 L-13 0 M13 0 L17 -2.5 L20 0" />
    </g>
  ),
  // The Three Cairns: three stone cairns on a rise.
  cairns: () => (
    <g className="vignette cairns">
      <Ground rx={23} ry={4} />
      {[[-13, 13], [0, 17], [13, 12]].map(([x, h], i) => (
        <g key={i}>
          <path className="stone" d={`M${x - 6} 0 Q${x - 6} ${-h * 0.45} ${x - 3} ${-h * 0.7} Q${x} ${-h} ${x + 3} ${-h * 0.7} Q${x + 6} ${-h * 0.45} ${x + 6} 0 Z`} />
          <path className="shade" d={`M${x} ${-h * 0.98} Q${x + 3.4} ${-h * 0.72} ${x + 3} ${-h * 0.7} Q${x + 6} ${-h * 0.45} ${x + 6} 0 H${x + 1} Z`} />
          <path className="ink faint" d={`M${x - 5} ${-h * 0.25} H${x + 5} M${x - 4} ${-h * 0.5} H${x + 4} M${x - 2} ${-h * 0.75} H${x + 2}`} />
        </g>
      ))}
    </g>
  ),
  // The Deep Anvil: a great anvil on a stone dais, ringing.
  anvil: () => (
    <g className="vignette anvil">
      <path className="stone" d="M-20 0 L-17 -5 H17 L20 0 Z" />
      <path className="shade" d="M6 -5 H17 L20 0 H6 Z" />
      <path className="iron" d="M-6 -5 L-4 -11 H4 L6 -5 Z M-15 -16 Q-12 -12 -6 -12 H8 L14 -16 H-15 Z M-9 -16 V-19 H11 V-16 Z" />
      <path className="hi" d="M-9 -19 H11 V-18 H-9 Z" />
      <path className="ring-glow" d="M-19 -24 q4 -4 8 0 M11 -24 q4 -4 8 0 M-14 -28 q4 -3 7 0 M7 -28 q4 -3 7 0" />
      <path className="fire" d="M14 -16 q2 -2 1.5 -4 q-2 1 -1.5 4 Z" />
    </g>
  ),
  // The Toll-stone: a tall marked standing stone beside a road.
  stone: () => (
    <g className="vignette stone-m">
      <Ground rx={18} ry={3.6} />
      <path className="road" d="M-22 2 Q0 -2 22 2" />
      <path className="stone" d="M-5 0 L-6 -20 Q-3 -27 2 -26 Q6 -24 5 -19 L5 0 Z" />
      <path className="shade" d="M2 -26 Q6 -24 5 -19 L5 0 H1 L1.5 -22 Z" />
      <path className="ink" d="M-3 -19 H2 M-3 -15 H2 M-3 -11 H1 M-0.5 -22 V-8" />
    </g>
  ),
  // The Cinder Gorge: a narrow cut between cliffs, water below, the old dwarf tower on its spur.
  gorge: () => (
    <g className="vignette gorge">
      <path className="rock" d="M-25 0 L-21 -18 L-14 -22 L-5 -20 L-3 0 Z M3 0 L5 -24 L13 -27 L20 -19 L25 0 Z" />
      <path className="rock dark" d="M-14 -22 L-5 -20 L-3 0 H-10 Z M13 -27 L20 -19 L25 0 H12 Z" />
      <path className="water" d="M-3 0 Q0 -8 -1 -20 L1 -20 Q2 -8 3 0 Z" />
      <path className="hi" d="M-0.4 -18 V-3" />
      <path className="stone" d="M7 -24 V-34 H12 V-24 Z" />
      <path className="shade" d="M10 -34 H12 V-24 H10 Z" />
      <path className="stone dark" d="M6.5 -34 H12.5 V-36 H11 V-37 H9.5 V-36 H8 V-37 H6.5 Z" />
      <path className="win" d="M8.6 -30 h1.4 v2 h-1.4 Z" />
      <path className="ink faint" d="M-21 -18 L-18 -6 M-5 -20 L-7 -8 M5 -24 L7 -12 M20 -19 L18 -8" />
      <Smoke x={-12} y={-22} h={9} />
    </g>
  ),
  // Deephold Gate: an arched gate cut in rock, a bridge before it.
  gate: () => (
    <g className="vignette gate-m">
      <path className="rock" d="M-24 0 L-19 -20 L-8 -27 L6 -28 L18 -21 L24 0 Z" />
      <path className="rock dark" d="M6 -28 L18 -21 L24 0 H8 Z" />
      <path className="stone" d="M-10 0 V-14 Q0 -24 10 -14 V0 Z" />
      <path className="gate" d="M-6.5 0 V-12 Q0 -19 6.5 -12 V0 Z" />
      <path className="ink" d="M-10 -14 Q0 -24 10 -14 M0 -19.2 V-17 M-6.5 -6 H6.5 M-3 -12 V0 M3 -12 V0" />
      <path className="bridge" d="M-14 2 Q0 -3 14 2 V4 Q0 -1 -14 4 Z" />
      <path className="ink" d="M-10 1.2 V3 M-5 0 V2 M0 -0.6 V1.4 M5 0 V2 M10 1.2 V3" />
    </g>
  ),
  // The Hall of Kings: a lair-door under the peak, gold glinting within.
  hoard: () => (
    <g className="vignette hoard">
      <path className="rock" d="M-25 0 L-13 -24 L-4 -18 L4 -33 L14 -18 L25 0 Z" />
      <path className="rock dark" d="M4 -33 L14 -18 L25 0 H6 Z" />
      <path className="gate" d="M-8 0 V-9 Q0 -17 8 -9 V0 Z" />
      <path className="gold" d="M-6 0 Q-3 -4 0 -2.5 Q3 -5 6 0 Z" />
      <g className="glint">{[[-2.5, -4], [2, -5], [4.5, -2.5]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 1.4} V${y + 1.4} M${x - 1.4} ${y} H${x + 1.4}`} />)}</g>
      <path className="ink" d="M-8 -9 Q0 -17 8 -9 M-13 -24 L-12 -10 M4 -33 L2 -18" />
    </g>
  ),
  // The Willowford: a small riverside hamlet with round doors and a ford.
  hamlet: () => (
    <g className="vignette hamlet">
      <path className="water" d="M-24 2 Q-10 -1 0 1.5 Q10 4 24 1 V4 H-24 Z" />
      <path className="hill" d="M-22 0 Q-14 -11 -4 -9 Q4 -12 12 -8 Q19 -7 22 0 Z" />
      <path className="shade" d="M4 -10 Q12 -9 22 0 H8 Q8 -5 4 -10 Z" />
      <circle className="door round" cx="-9" cy="-3.4" r="2.6" />
      <circle className="door round" cx="7" cy="-3" r="2.3" />
      <path className="win" d="M-14 -5 h1.6 v1.6 h-1.6 Z M1.5 -5 h1.6 v1.6 h-1.6 Z M12 -4.5 h1.6 v1.6 h-1.6 Z" />
      <path className="ink" d="M-9 -6 V-0.8 M7 -5.3 V-0.7" />
      <Tree x={-19} h={10} kind="leaf" />
      <Smoke x={4} y={-11} h={8} />
    </g>
  ),
};

/** Map vignette, drawn around (0,0) with its base on y = 0. About 46 units wide. */
export function Vignette({ art }: { art: PlaceArt }) {
  return ART[art]();
}
