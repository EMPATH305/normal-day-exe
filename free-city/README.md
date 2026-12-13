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

## Multiplayer status

The teammate's original optional **Firebase Realtime Database** player-position code remains included but has **placeholder settings**. Without actual Firebase setup, movement is local and no other live players appear across devices. Also, story city events currently synchronize only between tabs in the same browser; they are **not** backed by Firebase. The stated 30-player cap in the source is client-side and should not be relied upon for an enforceable occupancy cap.

Do not deploy with an unrestricted publicly-writable Realtime Database. Real online multiplayer will need database security rules, per-session permissions and validated rate limits.

## Testing

Run with a static HTTP server (e.g. `python3 -m http.server 8000` in repo root), then open `/free-city/`. Test avatar creation, movement, four hotspots, clue investigation, actions, report, repeat visits, tab syncing and phone UI. This version has passed JavaScript syntax and source-integrity checks; full real-browser and cross-device acceptance testing is still outstanding.

## Attribution

Pixel map, character generator and NPC motion are preserved from the teammate's uploaded `index 2.html`. Narrative scenes, incident system, dialogue overlay, and report are added for the NORMAL DAY.exe collaborative integration. Independent classroom fan project inspired by *Free Guy* (2021), not affiliated with the film.