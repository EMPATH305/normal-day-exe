# REAL CITY — A city with a script. And a way out.

An original multiplayer pixel-world game about ordinary routines, freedom and the unsettling similarities between people. Inspired by themes in *Free Guy* and *The Truman Show*, with original characters, interactions and narrative.

**Public game:** https://empath305.github.io/normal-day-exe/  
**Source:** [free-city/index.html](free-city/index.html)

## One continuous city

Players create a pixel character and enter **one shared REAL CITY**, with walkable streets, vehicles, human and NPC interactions, beaches, pigeons, buildings and interior rooms. Entering a location opens its *location-specific close-up* for conversation and physical puzzles; closing that scene returns the **same avatar to the same city**, not to another URL or an independent game. There are no iframe mini-games.

The revised experience integrates the supplied `REAL CITY 草稿.html` into the existing site:

- **Student / worker paths:** different schedules, housing, classroom or office experiences; role likelihood can be changed in the sound/settings panel for demos.
- **Daily life:** dorm/apartment, breakfast food court, university, convenience store, food-service shift, workplace, seaside and optional city leisure.
- **Environmental interactions:** menu and order slip, eraser, torn book pages, drink appliance, work badge and sink, recurring computer, other ordinary objects.
- **Environmental exits:** explore the sea, follow the unusually behaved white pigeon or find a hidden way through familiar places.
- **THE OTHER SIDE:** a real destination within the same city world; dialogue and scenes are connected to the narrative state.
- **Collective ending:** 13 simultaneously present departing characters gradually destabilize the city, and a departing player can observe others.
- **Sound:** layered audio controls; accessibility-oriented touch joystick and landscape layout.
- **Continue later:** progress is stored in the player's own browser. Use the in-game reset control to start a fresh story.

The gameplay uses one browser page with an outdoor top-down city canvas and close-up interior scene canvas **inside that same page**. The perspective change is a room interaction, not another website.

## Multiplayer: Firebase

GitHub Pages hosts the static client. Multiplayer uses the existing project's **Firebase Anonymous Authentication + Realtime Database** via `free-city/firebase-room-adapter.js`, replacing the uploaded draft's environment-specific room service.

- Config: `free-city/firebase-config.js`
- Database: `freecity/rooms/classroom-test/players`
- Rules: `free-city/firebase.database.rules.json`
- Older rules: the adapter falls back to the existing presence schema; the synchronized departure notification uses the already authorized incident stream.
- For full role, stage and departure-status synchronization, publish the updated **database rules** to Firebase Console. Updating the file in GitHub does **not** update rules deployed to Firebase.
- Anonymous identity and disconnect cleanup remain enabled. The 30-person room limit in client UI is not a server-enforced quota.

## Development and historical files

| Path | Purpose |
|---|---|
| `free-city/index.html` | **Active** integrated city HTML/UI |
| `free-city/real-city-draft-game.js` | **Active** merged city and narrative engine from the uploaded file |
| `free-city/firebase-room-adapter.js` | **Active** Firebase multiplayer compatibility adapter |
| `free-city/firebase-config.js` | Existing Firebase web app configuration |
| `free-city/firebase.database.rules.json` | Authenticated player/event validation and optional new fields |
| `archive/real-city-user-draft-20261214.html` | Exact original uploaded HTML |
| `archive/free-city-before-draft-firebase.html` | Earlier stable Firebase one-map prototype |
| `free-city/world-life.js`, `story.js` | Older experimental systems, not loaded in the merged game |

Legacy links `/real-city/` and `/free-city/life/` lead to the one live game. Do not revive `index.html.html` as another playable version.

## Verification

```bash
node scripts/check-firebase-integration.mjs
node scripts/check-real-city.mjs
```

GitHub Actions runs these checks on commits and pull requests. Automated syntax/schema checks do not replace multi-device tests with two or more real players: entering scenes, leaving them, presence, in-game roles, the multiplayer exit counter and phone/landscape controls require acceptance testing.

### Collaboration

Original classroom group project. Do not copy copyrighted film imagery or audio into the site.
