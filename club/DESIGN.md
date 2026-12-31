# The Operator's Club: concept and storyboard

## The idea

One continuous building, seen from inside. A visitor arrives at a hidden members' door, steps into a round lobby, and every chapter of Navya's work sits behind one of five doors. Rooms are **places you walk between**, not sections you scroll past. The camera is the main storyteller: it turns toward the door you are considering, dollies through the one you choose, and walks sideways around the rotunda when you jump from room to room.

**Why this beats the earlier prototypes.** They were a scroll page with a door animation on top. Here the motion *is* the navigation: the same camera, the same doors, and the same brass room plaque carry you through every move. The business evidence itself is animated too: ledger lines ink in, charts grow to their true values, and the products demo their own logic.

Alternatives considered and dropped:
- A full WebGL club: too heavy and risky for a recruiter's laptop or phone.
- A first-person corridor: forces a walk.
- A floor-plan map: abstract, and loses the "entering a room" feeling.

The CSS-3D rotunda gives real depth, loads instantly, and keeps every word in accessible HTML.

## Rooms (creative name + literal label)

| Door | Room | Literal label | What's inside |
|---|---|---|---|
| I | The Boardroom | Impact | A ledger that keeps realised and projected figures in separate columns, plus a briefing easel that draws the selected line to scale |
| II | The Lounge | Ventures | An open notebook: Found It's actual pilot on the left page, Chokho Jaipur's targets on the right |
| III | The Archive | Case studies | Nine manila files on a table, with brass index tabs that filter by role |
| IV | The Workshop | Products | Two benches. ReconOS and MID automation, each with a labelled synthetic demo and a live link |
| V | The Study | About & contact | A letter, a calling card with contact details, a timeline and skills |

The Archive sits at the centre door, because it is the most important room for a recruiter. "View case studies" is on the entrance and in the lobby. A **Quick view** (`#/quick`) puts everything on one page as charts and cards.

## Storyboard

1. **Entrance (0–1.3 s).** Wall sconces flicker on, revealing a panelled wall and a hidden door that carries the brass plate "Navya Juneja", her positioning and target roles. *Enter the club*, *Skip to case studies* and *Recruiter view* are visible from the first frame.
2. **Enter (≈1.5 s).** The door swings open on its hinge with a weighted ease. Warm light leaks through the widening gap. The camera pushes through, and the lobby settles from a close position into place. This plays once per session; "Replay entrance" is in the lobby.
3. **Lobby.**
   - Five arched doors stand on a curved wall, with a checkerboard floor, brass sconces, a pendant lamp and drifting dust in the light.
   - The pointer gives gentle parallax.
   - Hovering or focusing a door turns the camera about a third of the way toward it, dims the other doors, lifts the floor light pool, opens the leaves a crack, and shows a label with the literal section name.
4. **Into a room (≈1.1 s, cancellable).** The camera turns to face the door while the leaves open. The brass plaque lifts off the door and flies forward to become the room's header plaque. The camera dollies through the doorway into a bloom of that room's light, and the room resolves from blur.
5. **Room to room (≈0.65 s).** The camera walks around the rotunda: the current room swings out in perspective toward the side you are leaving, and the next one swings in from the side of its door. The plaque flies from one header to the next.
6. **Back to the lobby (≈0.9 s).** The room recedes, the camera pulls back out of the doorway, and the leaves close behind you.
7. **Inside rooms.**
   - Ledger rows ink in line by line, and the spotlight follows the selected line.
   - Files are dealt onto the table. Filtering sends non-matching files back into the drawer and slides the rest into place (FLIP).
   - Opening a file morphs that folder into the dossier (shared element), and closing folds it back.
   - The notebook's right page turns open, and the target gap draws as an arc.
   - The ReconOS demo walks one synthetic leak from detect to review to claim. MID tokens flow through five nodes, and one in twelve drops to review.
   - The letter writes itself in.

Timing rules:
- Toggles and filters run in 120–420 ms. Scene moves run in 0.5–1.1 s. Nothing blocks content.
- A newer click always wins: running animations are finished instantly and the new move starts from there.
- Motion is always on (owner's decision): there is no toggle and the OS reduced-motion setting is not applied. The Quick view is the calm path.

## Quick view: the one-page brief

For a 30-second scan. Six stat tiles, then eight small charts on parchment cards, each with a status label and a caveat line:
- money (realised one-off vs projected annual, hatched)
- a 95%+ migration ring
- success rate on a zero-based axis
- onboarding dumbbells that keep ranges as ranges
- Found It's revenue split with the 0.1% margin as 1 coin in 1,000
- Chokho Jaipur's −₹70 → +₹170 target gap
- a 100-square waffle for MID's synthetic ~99/~1
- ReconOS's checks

After the charts come nine file cards that open the full dossiers, a path strip and the toolkit. Palette: brass `#a87a26` and teal `#00819e`, checked with a colour-vision validator. Projected, target and synthetic figures use hatching, so status never relies on colour alone. Charts reveal as they scroll into view.

## Trade-offs

- **CSS 3D, not WebGL.** It gives crisp text, accessible buttons and a tiny bundle, at the cost of photoreal lighting. Materials are built from gradients, masks and grain, so no stock or AI-generated imagery is used.
- **Mobile gets a different scene,** a brass lift directory, not a shrunken rotunda. Rooms scroll as normal pages, and the directory row expands into the room.
- **Vanilla JS + Vite.** There are no framework or animation libraries, because the Web Animations API and one small tween helper cover everything.
- **Fonts.** Cormorant Garamond ships only old-style figures, so digits come from Playfair Display through a `unicode-range` face, keeping numbers aligned and legible.
