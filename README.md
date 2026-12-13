# REAL CITY — One continuous world

**Your life. Your choice.** An original classroom game about routine, personal agency and the strange contradictions hidden inside a perfectly friendly city.

**Play:** https://empath305.github.io/normal-day-exe/

There is **one game world and one canvas**, not a choice between separate games, a floating iframe, or a second perspective engine.

## A day in the actual multiplayer city

After customizing your avatar you wake in a dorm room in the same top-down pixel city as the other Firebase-connected players. You can walk out the door, explore, enter shops and buildings, interact with residents and look closely at ordinary objects. The city remains live during inspection.

The city's *real, walkable interiors* now include:

- **Residence**: alarm, MY LIFE calendar, identical wardrobe, poster, yearbook, recursive computer, bed.
- **Breakfast shop**: owner, preprinted slip, tiny eraser, customer quietly changing an order. Rub the slip to enter a personally chosen meal.
- **University classroom**: repeating professor speech, students, textbook with draggable pages, a hidden way beyond the classroom.
- **Convenience store**: bottled tea, strange fictional appliance, cashier, absent lunch break and a hidden otherworldly entrance.
- **Food-service workplace**: manager, recurring orders, job badge, wash sink and a coworker who quietly changes their situation.
- **THE OTHER SIDE**: a genuine room on the same map (the darkened house), with simulated monitors and other characters who have different views of freedom.

Other city locations, characters, vehicles, emotes and multiplayer interactions remain part of this same city. Entering THE OTHER SIDE transports the same avatar to a room on the map; it is not a new game or an iframe. Object close-ups pause movement only while the player interacts.

## Gameplay principles

There are no glowing clues, "awareness" meters, mandatory quest targets or automatic win conditions. The ordinary schedule repeats when the player goes to bed, but discoveries, personal notes and altered possibilities persist locally. Players may explore or make discoveries out of sequence.

**Controls**: WASD / arrow keys or tap-and-hold to walk; **E**, **EXAMINE** or directly tap a nearby object; **MY LIFE** opens the in-game calendar. Mouse/touch drags enable special physical interactions.

## Multiplayer and Firebase

Firebase Anonymous Authentication and Realtime Database remain the same as before. Avatar positions and actions share one room. Major narrative discoveries can register in the existing shared municipal incident stream, while private decisions and daily cycle are saved only in the player's browser.

The nominal 30-player cap is not server-enforced; use abuse protection before public-scale use. Firebase project credentials and database rules remain in `free-city/`; do not commit private admin credentials.

## Structure

- `free-city/index.html`: the **only active game canvas** and multiplayer engine.
- `free-city/world-life.js`, `world-life.css`: physically located object interactions and daily-life state.
- `free-city/story.js`: background municipal event synchronization, without visible quest UI.
- `free-city/firebase-config.js` and `firebase.database.rules.json`: real-time room settings.
- `/real-city/` and the root `/` redirect to `/free-city/`.
- Earlier independent experiments are archived for reference but not presented as separate playable modes.

## Verification

`node scripts/check-firebase-integration.mjs` and `node scripts/check-real-city.mjs` are run by GitHub Actions. Real-device three-player acceptance testing is still required for new room-level interactions.

Inspired by themes from *Free Guy*, *The Truman Show* and *Bolt*. Original classroom project; not affiliated with the films.
