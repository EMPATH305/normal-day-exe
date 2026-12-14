# REAL CITY — Single live multiplayer entry

Open `/free-city/`, or the repository root redirect. The uploaded December 14 game source and the earlier Firebase city are **integrated** in this folder:

- `index.html` renders player creation, one walkable town, and contextual close-up scenes.
- `real-city-draft-game.js` provides room navigation, student/worker routines, NPCs, seaside and pigeon exits, THE OTHER SIDE, and 13-player city collapse.
- `firebase-room-adapter.js` maps the uploaded draft's peer APIs onto the original Firebase Anonymous Auth + RTDB.
- `firebase-config.js` is the existing public Firebase web config.
- `firebase.database.rules.json` needs to be published through Firebase Console if role/stage/escape fields should be sent directly. The adapter includes older-rules fallbacks, including an authenticated incident-based escape notification.
- `world-life.js`, `world-life.css`, `story.js` and `life-bridge.js` are historical reference modules and **must not** run alongside the active game.

There is no iframe, second play URL, or separate online session for the life story. The 2D main city and location-triggered close-up views share the same avatar, state and room connection. A first-person close-up is a view *inside the same world*, not a separate site.

The source uploaded as `REAL CITY 草稿.html` is preserved intact at `archive/real-city-user-draft-20261214.html`. The pre-merge stable game is kept at `archive/free-city-before-draft-firebase.html`.

## Checks

```bash
node scripts/check-firebase-integration.mjs
node scripts/check-real-city.mjs
```

**Manual acceptance**: first player chooses student or worker, second player joins the same room, both see each other outdoors, one enters/exits a building and resumes at the correct door, one uses a hidden exit, the departure count changes on the other player's screen. Verify on phones in landscape.
