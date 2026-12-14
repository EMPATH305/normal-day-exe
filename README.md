# REAL CITY — A city with a script. And a way out.

## REAL CITY 草稿 3 — 2026-12-14

This version updates **the existing playable REAL CITY** (not a second mini-game, iframe or new website):

- **Food-service work is playable:** cook the patty, assemble a burger, hand it through the serving window, and repeat the work shift. On-screen stage hints make the three steps visible during a classroom demonstration.
- **Departures accumulate:** each player's persistent browser ID and a short-lived shared departure ledger feed the **13-player city-collapse ending**. The count can survive another player's disconnection and is deduplicated by player ID.
- **Shared new-game reset:** the in-game settings now include a two-step confirmation to start a fresh group demonstration, synchronized with an epoch message.
- **Firebase backend retained:** the older Claude room API in the uploaded prototype is replaced with the existing Firebase Anonymous Authentication and Realtime Database room. The adapter supports four levels of database-rules compatibility, and records departures/resets as authenticated room incidents.
- **Previous features kept:** Chinese/English UI, student/worker routines, pigeon and sea escape routes, contextual interior close-ups in the same city, multiplayer avatar movement, sound and mobile joystick.

**Rules deployment:** `free-city/firebase.database.rules.json` adds optional `pid`, `eg` and `ec` fields. Publishing to GitHub alone does not deploy these Realtime Database rules to Firebase Console. When old rules are still active, the adapter automatically omits unsupported fields but uses the previously authorized event stream to synchronize depart/reset actions; older records are limited to the most recent events, so this is a classroom demo, not a permanent authoritative game ledger.

**Recover previous version:** `archive/real-city-user-draft-3-20261214.html` stores the exact user upload; `archive/free-city-active-before-draft3-20261214.html` and `archive/real-city-active-before-draft3-20261214.js` preserve the previous deployed version.

Checks: `node scripts/check-real-city.mjs`, `node scripts/check-firebase-integration.mjs` and `node scripts/check-escape-sync.mjs`. Automated checks include a simulated Firebase connection but **do not replace real three-device testing**.


## REAL CITY Draft 2 — December 14, 2026

The uploaded **REAL CITY 草稿 2.html** has been integrated into the same live multiplayer page, not published as a second playable version.

- **Bilingual interface**: Chinese and English selectors on player creation and settings; runtime translations cover scene labels, HUD and dialogues, with font-size adjustments for longer English text. Some translations are authored/local and should be reviewed during live acceptance.
- **White-pigeon hidden route**: a more forgiving cumulative-follow mechanic (20 seconds of proximity with a brief grace period), clearer visual indications and a discoverable opening.
- **More responsive characters and NPCs**: improved collision clamping and a new cartoon reaction effect synchronized through optional player state `pp`.
- **Live classroom ending demo**: a settings slider can simulate the 0–13 departures with optional synchronized field `tl`. This is a **demonstration control**, not a verified player-count ledger; leave it off when evaluating real player departures.
- **One world and the same Firebase room**: retains the existing Anonymous Auth, shared position stream, student/worker routes and interactive building scenes; no iframe or alternate game site.
- **Reset**: clears the local game progress and the new optional reaction effect without patching native browser storage APIs.

**Firebase deployment note**: the updated `free-city/firebase.database.rules.json` validates optional `pp` and `tl` fields. Publishing the file to GitHub does **not** publish rules to Firebase Console. Until the updated rules are actually published, the client retries the existing legacy schema: core position and presence can continue to work, but some new peer-only effects or shared demo values will not synchronize.

**Rollback**: see `archive/real-city-user-draft-2-20261214.html` (exact uploaded source), `archive/free-city-active-before-draft2-20261214.html` and `archive/real-city-active-before-draft2-20261214.js` (pre-update live version).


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
