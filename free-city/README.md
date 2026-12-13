# NORMAL DAY.exe × FREE CITY — playable integration

This combines a teammate's uploaded **自由城** pixel-world prototype with the original NORMAL DAY.exe's absurdist investigations and choice-driven story.

## Routes

- `free-city/index.html`: integrated playable version (English interface; avatar creator, NPCs, pixel map, conversations, municipal incidents, end-of-day report)
- `free-city/original.html`: untouched copy of teammate's original submitted HTML
- `index.html`: existing NORMAL DAY.exe solo experience, intentionally preserved
- `experiments/shared-city.html`: earlier independent shared-city lab, intentionally preserved

## Controls

1. Create a character and select **ENTER FREE CITY**.
2. Use WASD / arrow keys or click/touch to walk.
3. Approach a **gold diamond** in front of the café, bank, the park fountain, or the beach.
4. Press **E** or tap the **INTERACT** button to inspect three clues and make a choice.
5. Visit at least two areas and click **FILE DAY REPORT** to see the ending.

Players' unusual/question choices increase the city's shared instability and change municipal announcements. Tabs of the **same browser profile and same origin** can share city incident records via `BroadcastChannel` and `localStorage`. The individual player's story choices stay in that tab's `sessionStorage` to prevent duplicate submission on reload.

## Online multiplayer (Firebase Realtime Database)

**Firebase multiplayer is now implemented, but disabled until you configure your own Firebase project.**

Follow **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** for the exact Firebase Console steps and the security rules in [firebase.database.rules.json](./firebase.database.rules.json). Edit the public web app identifiers in [firebase-config.js](./firebase-config.js). Never put a service-account JSON/private key in the repository.

Once the config, Anonymous Authentication and secured Realtime Database are enabled:

- Players who enter the same room are visible to each other and move in near real time.
- `onDisconnect().remove()` cleans up presence after a player leaves.
- Odd/question choices publish shared incident events; everyone in the room sees the city's instability change.
- The original tab-only city synchronization remains a solo-mode fallback.
- **The advertised 30-player count is only advisory, not a server-enforced capacity limit.** The rules validate identity/data, but do not include anti-spam throttling, invitations or App Check. For a three-person private test this is acceptable; for a public launch add stronger controls.

## Testing

Run with a static HTTP server (e.g. `python3 -m http.server 8000` in repo root), then open `/free-city/`. Test avatar creation, movement, four hotspots, clue investigation, actions, report, repeat visits, tab syncing and phone UI. JavaScript syntax and source-integrity checks have passed. **Actual Firebase multiplayer connectivity requires your Firebase configuration and remains untested on separate devices.**

## Attribution

Pixel map, character generator and NPC motion are preserved from the teammate's uploaded `index 2.html`. Narrative scenes, incident system, dialogue overlay, and report are added for the NORMAL DAY.exe collaborative integration. Independent classroom fan project inspired by *Free Guy* (2021), not affiliated with the film.