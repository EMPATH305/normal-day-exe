# Shared City Lab (isolated experiment)

A separate prototype for simultaneous visitors and communal absurdity. It does **not** alter the normal single-player game or the `main` branch.

## How to try it

From a static server, open **`experiments/shared-city.html`**. Open a second tab at the same URL, preferably in the same browser profile. Inspect a location and choose a strange action in one tab. The incident feed, city instability meter and municipal announcements update in the other tab.

You can also press **Simulate another citizen** to generate shared city incidents without needing another tab.

## What this version really does

- Shared incident log and city instability level synchronized through `BroadcastChannel` with `localStorage` as fallback, limited to tabs on the same origin/browser profile.
- Each visitor independently explores four places and investigates clues; nobody sees another player's position.
- NPC dialogue and status banners become more absurd as shared instability grows.
- Reset sends a new session epoch; old tabs won't resurrect the previous state.
- No external account, key, real-time backend, database, or paid service required.
- **Not yet a true online multiplayer game. Different devices will not share state.** GitHub Pages does not provide a shared database.

## Future real multiplayer integration

Add a real-time database (such as Firebase Realtime Database) and authenticate/session-scope contributions. Persist incident totals on the server, limit spam, and carefully define database security rules before allowing classroom traffic. Do not deploy a publicly writable unauthenticated database. Keep a local-only fallback for classroom Wi-Fi failures.

## Testing

Open two tabs. Add an incident in one and verify the second updates. Verify a new tab loads existing incidents. Test resetting and making new actions. Browser/device stress testing remains outstanding.

## Team safety

Work is limited to the experimental `experiment/shared-city` branch and `experiments/` folder. Merge into `main` only after group review.