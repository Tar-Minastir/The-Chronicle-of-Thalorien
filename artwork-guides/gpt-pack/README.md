# Image-generator pack: The Chronicle of Thalorien

Everything here is meant to be sent to an image generator such as ChatGPT. Regenerate with
`npm run art:briefs && npm run art:pack` after the campaign documents change.

## How to use it

1. **Start each chat by attaching `style-reference.png`** (the approved Uchkeken painting) and saying:
   "Match this painting's style for every image in this chat."
   For a **region**, attach `style-reference-no-tree.webp` instead: generators copy the White Tree from the
   first reference, and there is only one White Tree in the world (at the heart of Uchkeken).
2. **One image per request.** Open the prompt file, copy all of it, and paste it.
   - For a **region**, also attach that folder's `layout-guide.png`. It fixes where everything goes, which is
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

## Regions (6)

| Region | Folder | Size | Save as |
|---|---|---|---|
| The north-west | `regions/north-west-region/` | 1536 × 1024 | `public/atlas-art/regions/north-west-region.png` |
| The north-east | `regions/north-east-region/` | 1536 × 1024 | `public/atlas-art/regions/north-east-region.png` |
| The western marches | `regions/west-region/` | 1024 × 1536 | `public/atlas-art/regions/west-region.png` |
| The eastern marches | `regions/east-region/` | 1024 × 1536 | `public/atlas-art/regions/east-region.png` |
| The south-west | `regions/south-west-region/` | 1536 × 1024 | `public/atlas-art/regions/south-west-region.png` |
| The south-east | `regions/south-east-region/` | 1536 × 1024 | `public/atlas-art/regions/south-east-region.png` |

The Uchkeken centre is already painted. Outer regions reach under it; that part is hidden by the centre painting.

## Places (40)

| Place | Prompt file | Record |
|---|---|---|
| Uchkeken | `places/uchkeken.txt` | 3 quoted lines |
| The heart of Uchkeken | `places/heart-of-uchkeken.txt` | 2 quoted lines |
| The Thornwall | `places/thornwall.txt` | 3 quoted lines |
| The Bough-House | `places/bough-house.txt` | 1 quoted line |
| Elendrath | `places/elendrath.txt` | 3 quoted lines |
| The Moon-Well | `places/moon-well.txt` | 2 quoted lines |
| Ithilmar | `places/ithilmar.txt` | 3 quoted lines |
| The Silverwood | `places/silverwood.txt` | 3 quoted lines |
| Greyfold | `places/greyfold.txt` | 3 quoted lines |
| The Moonroad | `places/moonroad.txt` | named only |
| Taur-Galen | `places/taur-galen.txt` | 3 quoted lines |
| Ennor-Lûth | `places/ennor-luth.txt` | 2 quoted lines |
| The Silver Mere of Calanor | `places/silver-mere.txt` | 3 quoted lines |
| The Northern Fells | `places/northern-fells.txt` | 1 quoted line |
| The Grey Step | `places/grey-step.txt` | 3 quoted lines |
| The Nindor | `places/nindor.txt` | 3 quoted lines |
| The Three Cairns | `places/three-cairns.txt` | 2 quoted lines |
| Hirnost | `places/hirnost.txt` | 2 quoted lines |
| Harrowmere | `places/harrowmere.txt` | 1 quoted line |
| Kharûn | `places/kharun.txt` | 3 quoted lines |
| Khazad-Ûrbal | `places/khazad-urbal.txt` | named only |
| The Hall of Kings | `places/hall-of-kings.txt` | 1 quoted line |
| The Whispering Ice | `places/whispering-ice.txt` | 1 quoted line |
| The Ashen Waste | `places/ashen-waste.txt` | 1 quoted line |
| The Teeth | `places/teeth.txt` | 1 quoted line |
| Dun Ommar | `places/dun-ommar.txt` | 2 quoted lines |
| The Deep Anvil | `places/deep-anvil.txt` | 3 quoted lines |
| The Ironway | `places/ironway.txt` | 1 quoted line |
| The Toll-stone | `places/toll-stone.txt` | 2 quoted lines |
| The Cinder Gorge | `places/cinder-gorge.txt` | 1 quoted line |
| Deephold Gate | `places/deephold-gate.txt` | 2 quoted lines |
| The Harrow | `places/harrow.txt` | 1 quoted line |
| The Senn | `places/senn.txt` | 1 quoted line |
| Aranthal | `places/aranthal.txt` | 2 quoted lines |
| The Sennhold | `places/sennhold.txt` | named only |
| Elsmere | `places/elsmere.txt` | 1 quoted line |
| Foxhollow | `places/foxhollow.txt` | named only |
| The Sarnmoor | `places/sarnmoor.txt` | named only |
| Tirn Ostar | `places/tirn-ostar.txt` | named only |
| The Willowford | `places/willowford.txt` | named only |

## Factions (8)

| Faction | Prompt file |
|---|---|
| Morgalath and his ashwings | `factions/morgalath-and-his-ashwings.txt` |
| Baron Halloran's Grey Lanterns | `factions/baron-halloran-s-grey-lanterns.txt` |
| The Weaver | `factions/the-weaver.txt` |
| Royal house of Elendrath | `factions/royal-house-of-elendrath.txt` |
| Dun Ommar / House Ironbrow | `factions/dun-ommar-house-ironbrow.txt` |
| The Laughing Mask | `factions/the-laughing-mask.txt` |
| Greyfold | `factions/greyfold.txt` |
| The Reader's people | `factions/the-reader-s-people.txt` |

## Rules carried by every prompt

- Paint only what the quoted lines establish; the rest is plausible interpretation, never new canon
  (no armies, borders, named heraldry, extra named buildings or new places).
- Uchkeken stays fire-scarred around the young White Tree. The Silver Mere is not a harbour.
- No characters or portraits (the Character Appearance Registry does not exist yet).
