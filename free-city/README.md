# REAL CITY — the single multiplayer game

**There is no longer a separate first-person mode or game-within-a-game iframe.** All daily-life scenes, rooms and secrets exist in the physical canvas map of Free City.

## Player flow

1. Open the public site, customize the avatar, and choose ENTER REAL CITY.
2. The player wakes **inside the residence room**, at 07:30, in the same online city as everybody else.
3. Walk outside and enter the café (breakfast shop), university building (class), convenience store (lunch), and food-service workplace (shift). You may visit in any order.
4. Inspect things with E, EXAMINE or by tapping an object near the avatar; some ordinary objects can be dragged or rubbed.
5. At night return to the residence, inspect the recursive game on the computer, and sleep to begin the next day.
6. Unusual interactions can open THE OTHER SIDE, a walkable dark interior of a house in the **same** city. Characters and simulated surveillance displays remain available there.

No obvious clues, achievements or compulsory progress meter. Personal discoveries, date and schedule are stored locally.

## Components

- `index.html` — original avatar editor, connected pixel city, NPCs, all buildings, actual shared Firebase position state.
- `world-life.js` — mapped scene props, close-up interactions, routine and persistent choices, Firebase event additions.
- `world-life.css` — close-ups layered over the same canvas.
- `story.js` — municipal narrative / event sync; old glowing markers and report buttons are disabled.
- `firebase-config.js`, `firebase.database.rules.json` — original three-person multiplayer config and security, unchanged.
- `life/` and `life-bridge.js` are **archival, not loaded**; the old separate page now redirects to this game.

## Testing

Run `node scripts/check-firebase-integration.mjs` and `node scripts/check-real-city.mjs`. Then test three separate devices in the same Firebase room, city movement, room entry, touch interaction, scratch gestures and THE OTHER SIDE. New interactions have not yet been independently verified on every phone type.
