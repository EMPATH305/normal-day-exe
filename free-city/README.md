# REAL CITY — Unified pixel city + first-person daily life

This directory is the **single playable game**. The standalone first-person prototype is now an in-game layer at `free-city/life/`. The home URL and old `/real-city/` route both enter this unified experience.

### One continuous player journey

1. Choose avatar → enter the Firebase multiplayer pixel city.
2. First visit opens your 07:30 first-person residence, beginning the scripted day.
3. **RETURN TO THE CITY** reopens the same top-down map and avatar. Firebase presence remains connected.
4. **MY LIFE** resumes the day. At café/bank/park/beach, **E → STEP INSIDE THIS PLACE** goes directly to breakfast / market / campus / rest.
5. Daily narrative choices and discoveries persist via localStorage independently of other players.
6. Erasing the order slip, tearing the book, using the fictional portal and washing the work badge publish key incidents to the shared city when Firebase Authentication is connected.

The first-person layer is unloaded when closed to avoid two active animation engines. Your narrative save is retained on the same origin.

### Multiplayer

- Anonymous Auth + secured Realtime Database with synchronized avatar locations and appearance.
- Shared municipal incidents and status updated from world choices and first-person discoveries.
- `onDisconnect` cleanup, with a legacy-rules compatibility path.
- The `/free-city/` route requires your `firebase-config.js`. See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).
- Not a fully synchronized 3D multiplayer narrative; personal scene state stays local.

### Controls

- Pixel city: WASD, arrows or touchscreen; **E / INTERACT** opens nearby venue dialogue; **MY LIFE** opens the first-person daily routine.
- Daily life: click/tap scene objects, drag/scratch puzzle surfaces, use the phone schedule and revisit previous stops. **RETURN TO THE CITY** is always available.
- Most hidden clues are unmarked. No required awakening meter or overt puzzle instruction.

### Original work and backups

- The teammate's source remains `free-city/original.html`.
- Archived single-player versions remain in `real-city/legacy.html` and `archive/normal-day-original.html`.
- Source check: `node scripts/check-firebase-integration.mjs && node scripts/check-real-city.mjs`.

### Limitations

The perspective scenes use 2D SVG illustrations rather than free-moving 3D and simulate other NPCs' behavior in THE OTHER SIDE. Genuine cross-device testing and mobile gesture validation should be repeated after integrating both modes.
