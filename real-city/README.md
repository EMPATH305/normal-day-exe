# REAL CITY — first-person narrative prototype

An original, playable first-person story about routines, identity, and choosing what to do with your time. Adapted from the team's supplied **REAL CITY｜遊戲網站修改完整指令**. Inspiration is thematic (*Free Guy*, *The Truman Show*, *Bolt*); all art, scenes and dialogue in this implementation are original. Not affiliated with these films.

## Launch

- Website route: `/real-city/` (when the repository's GitHub Pages deployment finishes).
- Offline/local: `python3 -m http.server 8000` in the repository root, then visit `http://localhost:8000/real-city/`.
- No build tools, API keys, Firebase account or backend are required. `real-city/` is deliberately an **independent single-player story**, and does not replace or disable the existing Firebase-powered `/free-city/`.
- Desktop: click characters and objects in the scene. Mobile: tap them. Keyboard: Tab + Enter/Space to inspect objects; `Alt+Right/Left` travels between scheduled stops; Escape closes overlays.

## Playable chapters

1. **Residence (07:30)** — alarm, identical clothes, poster, yearbook, phone calendar, schedule; adding a personally chosen activity receives the system's politely restrictive response.
2. **Breakfast (08:30)** — both default replies give the same meal; find and pick up the small eraser, use it on the preprinted receipt (mouse/finger rubbing), and order a combination of foods. The unlocked shop exposes ingredient origins and the cook's own perspective.
3. **University class (09:00)** — professor's repetitive message, identical student notebooks and background NPC hint. The normal lecture runs ~12 seconds. The textbook can be read and its page corner dragged to tear sheets, opening a hidden area.
4. **Convenience store (12:30)** — drinks, shelves, false clocks, automated cancellation of lunch. An impossible fictional space is hidden in the appliance. Drag a selected virtual drink to the fictional aperture to enter the hidden room.
5. **Food-service shift (13:00)** — endless replacement orders, manager monologue, repetitive life. The badge may be moved to the running sink, then rubbed blank on an interactive canvas; the worker can leave or continue working voluntarily.
6. **Evening (19:00)** — a recursive version of the REAL CITY game showing the same bedroom inside its own fictional game. Closing it may lead to sleep or independent exploration.
7. **THE OTHER SIDE** — six **simulated** surveillance views (not player screens), conversations among six characters who disagree about freedom, a contradictory slogan, and open routes to the campus and a resting place.

## Mechanics and design principles

- Hidden clickable objects are not marked with glow, arrows or explicit puzzle instructions.
- Background figures use quiet cyclical animation instead of saying what players must do.
- No freedom meter, awakening gauge or achievement progress.
- Puzzles are available immediately on a player's first encounter with each location. Each chapter has an independent completion flag.
- Every day loops in the same order, with the day/date changing. Unlocked discoveries, notes and personal choices persist in `localStorage`.
- The world has **no fail state** for waiting, exploring or declining a prescribed activity. Players may repeat and revisit scenes.
- `window.RealCityDev` is a simple local QA helper (no server connection).

## Boundaries of this prototype

This is a substantial **first playable slice**, not a fully illustrated commercial first-person 3D game. The first-person scene is painted with responsive hand-authored 2D vector perspective art; characters are 2D figures, and hidden NPC behaviors are CSS animations rather than cinematic storyboarding. Object interactions use custom browser overlays, pointer-based dragging and canvas erasure. The miniature surveillance feeds and recursive game view are in-game simulations rather than live capture. Accessibility includes keyboard focus and touch input, but should undergo actual phone usability testing.

**The source document ends abruptly in section 12 after “玩家可以感…”**, so the final section cannot be faithfully implemented beyond the visible details.

The team should validate the narrative pacing, intended English-language presentation, exact visual design, and interaction discovery before presenting this as finished. No cross-device multiplayer is claimed for this route.

## Test checklist

- Click each first-person object; dismiss modal by X, outside click and Escape.
- Grab the café eraser, scratch the order slip, choose a new meal, and revisit kitchen/owner.
- Inspect textbook and drag its folded corner outward twice; check that THE OTHER SIDE opens.
- Select a drink, drag it onto the imaginary portal target; check that THE OTHER SIDE opens.
- Drag the work badge onto the sink and rub the name off; verify the shift changes.
- Re-enter from THE OTHER SIDE; visit campus and resting place.
- Open the game in the evening and run nested game depth; close it and sleep; verify day number increases without losing previous discoveries.
- Refresh page and confirm save restoration. Test desktop, touch/mobile and keyboard independently.