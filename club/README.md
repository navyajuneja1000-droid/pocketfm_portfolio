# Navya Juneja · The Operator's Club

A cinematic, room-based portfolio for Founder's Office, Growth, Category and Program roles. See [DESIGN.md](DESIGN.md) for the concept and storyboard.

## Run it

```bash
cd club
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4173
```

Static output; it deploys to any static host (Vercel: root `club`, build `npm run build`, output `dist`). The page sets `noindex` for private review: remove the `robots` meta in `index.html` when you go public.

## Routes (deep-linkable)

| Route | What |
|---|---|
| `#/` | Entrance on the first visit of a session, otherwise the lobby |
| `#/lobby` `#/impact` `#/cases` `#/ventures` `#/products` `#/about` | Rooms |
| `#/cases/<id>` | A case file (`leakage`, `migration`, `travel`, `onboarding`, `intl`, `goat`, `foundit`, `reconos`, `mid`) |
| `#/contact` | The Study, scrolled to the calling card |
| `#/quick` | The one-page brief: stat tiles, eight charts, all nine files, path and toolkit |
| `#/entrance` | Replay the entrance |

## Editing content

Everything lives in **`src/content.js`**:
- **`profile`:** name, positioning, roles, contact (set any field to `null` to hide it), `portrait`, `resume`.
- **`ledger`:** Boardroom lines. `status` must be `realised`, `projected` or `actual`.
- **`cases`:** every file. The fields are problem, reasoning, action, outcome, lessons and optional `more` / `links`. `roles` drive the Archive filters (`fo`, `growth`, `category`, `program`).
- **`needStates`, `venture`, `recon`, `midFlow`, `timeline`, `skills`, `letter`:** the room-specific content.

Images go in `public/` (`portrait.jpg`, `og.jpg`, `favicon.svg`). To add the CV, drop the PDF into `public/` and set `profile.resume: '/Your_CV.pdf'`. A CV button then appears on the contact card and in the quick view.

## Still needed from you

- [ ] **CV.** Hidden for now. The brief says not to use the older Cogent CV claims, so `resume` is `null` until the updated CV arrives.
- [ ] **Contact details.** The site currently shows the email, phone and LinkedIn you supplied earlier in this project. Confirm them, or tell me to switch the email to the Masters' Union address.
- [ ] **Portrait.** Uses the photo you supplied earlier (`public/portrait.jpg`). Replace the file, or set `portrait: null`.
- [ ] **Confidentiality review** of the PhonePe figures (₹15 Cr, ₹8 Cr projected, 78→82%, turnaround days, 95%+) and the GOAT Labs assignment data before going public.
- [ ] **Dates.** PhonePe is shown as 2023–2025 and Cogent as 2025–2026. The brief says PhonePe started July 2023, while the earlier résumé says June 2023, so I used years only.

## Decisions made without explicit guidance

- **Content.** Content follows the brief's source of truth only. Cogent appears as role and tenure only. Earlier portfolio items (H2H, WOW! World, Perfora, Prolectro) are left out because the brief doesn't list them.
- **Labels.** Every figure carries a visible status: Realised, Projected, Actual · pilot, Target · plan, Assignment, Synthetic test or Built · live.
- **Charts.**
  - The success-rate chart starts at 0%, so the 4-point gain is drawn at true size.
  - Onboarding ranges are drawn as ranges, not midpoints.
  - Found It's 0.1% margin sliver is drawn wider than scale, and the chart says so.
  - The one-off recovery and the projected annual saving share an axis for size only, and the chart says so.
- **Products.** The product demos are clearly labelled synthetic examples, not screenshots of real data.
- **Chokho Jaipur.** No calculator: three target inputs and the gap from −₹70 to +₹170 explain it better than sliders would.
- **No sound.** There is also no analytics or tracking, and no external requests at runtime: fonts are bundled.

## QA

Tested with Playwright (Chromium) against the dev server and the production preview. Screenshots are in `docs/qa/`; a ~35 s screen recording is `docs/walkthrough.mp4`.

Passed:
- Views at 1440×900, 1280×720 and 390×844: entrance, lobby, all five rooms, a dossier and the quick view.
- No horizontal overflow at those sizes.
- No console errors.
- The full click-through:
  - entrance → lobby → door → room
  - ledger lines
  - room → room through the nav
  - **interrupting** a transition with a second click (the latest wins)
  - Archive filters (Category shows 2 files)
  - folder → dossier → Esc
  - browser Back reopens the dossier
  - room → lobby
  - keyboard arrows between doors, Enter to go through
  - direct deep links, including after a refresh
- Focus moves to each room's heading. The dossier traps focus and returns it to its folder.

Fixed during QA:
- A focused door is released before the camera flies through it.
- A dimming overlay z-fought with the door plaques mid-turn and split them. Dimming now applies per layer.
- Every scene move has a watchdog. If the browser stops producing frames, the move is completed after ~1.9 s, so navigation can never hang.
- Adaptive quality: if the lobby measures slow (more than 60% of frames over 42 ms), it drops the dust and the pointer parallax.

Performance caveat: this container has no GPU. Headless Chrome renders the 3D lobby at a few fps while the camera moves, against 60 fps in rooms. Real devices with GPU compositing should be far smoother, but this was **not** measured on real hardware.

Not tested:
- Lighthouse and Core Web Vitals scores.
- Safari and Firefox rendering (the 3D rotunda uses standard CSS transforms, and the mask on the door arches has a `-webkit-` fallback).
- Real touch devices.
- Screen readers beyond semantic structure and labels.

## How the motion goes beyond a door animation and a scroll page

- **One camera.** The lobby is a real 3D rotunda (a cylinder of wall panels and five doors) with one camera:
  - it turns toward the door you hover or focus;
  - on click it faces the door, opens it and dollies through;
  - on Back it pulls out the same way.
- **Room to room** moves are sideways walks whose direction matches where the doors stand.
- **Shared elements.**
  - The brass plaque flies from the door into the room header, and between room headers.
  - Folders morph into dossiers and back.
- **Data motion is honest.** Bars grow from zero to their real values, the onboarding dots slide from before to after, and the ledger inks in line by line.
- **Products demonstrate their logic:** one synthetic leak moves from detect to review to claim, and MID requests flow through five nodes with ~1 in 12 routed to review.
- **Everything is interruptible and skippable.** Motion is always on by your choice (there is no toggle, and the OS reduced-motion setting is not applied); the Quick view is the calm path.
