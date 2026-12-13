# Firebase setup — NORMAL DAY.exe × FREE CITY (3-person classroom test)

This guide connects the **existing** `free-city/` game to Firebase Realtime Database so three people on separate computers/phones can see one another and contribute to the same city incidents.

**Important:** No Firebase project has been created or configured on your behalf. Until you complete these steps, the game intentionally continues to run in solo mode.

## 1. Create an isolated Firebase project

Visit https://console.firebase.google.com/ → **Add project**. Suggested name: `normal-day-free-city`. Keep this project separate from EMPATH. Analytics is optional and not required for the game.

## 2. Register the web application

Project overview → **Add app** → **Web** (</>) → app nickname `normal-day-web` → **Register app**. You can use GitHub Pages; Firebase Hosting is *not* necessary. Copy the values from the `firebaseConfig` object.

## 3. Enable anonymous authentication

**Authentication** → **Get started** → **Sign-in method** → **Anonymous** → **Enable** → **Save**.

No player registration form is needed. Firebase assigns a unique anonymous user ID to each browser profile.

## 4. Create Realtime Database

**Realtime Database** → **Create database** → choose the nearest available region → **Start in locked mode** (do NOT use public test-mode rules). This is **Realtime Database**, *not Cloud Firestore*.

Copy the database URL (usually `https://PROJECT-default-rtdb.REGION.firebasedatabase.app` or another URL shown by Firebase). Use the exact URL displayed by your project.

In **Realtime Database → Rules**, replace the rules with the *entire JSON contents* from [firebase.database.rules.json](./firebase.database.rules.json) and click **Publish**.

These rules require Firebase Authentication, enforce each player's ownership of their position, validate data shapes/ranges, and permit only adding properly formatted incident records to the class room. They **do not** implement a hard server-side 30-player admission cap, per-user action cooldown, invite restrictions or App Check. They are for a small controlled trial rather than an open public launch.

## 5. Fill in the game's Web config

In GitHub, edit `free-city/firebase-config.js`. Replace the placeholders with **your own Firebase Web App configuration**:

```js
window.FREE_CITY_FIREBASE = {
  config: {
    apiKey: "YOUR_WEB_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_EXACT_DATABASE_URL",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_WEB_APP_ID"
  },
  room: "classroom-test"
};
```

The five values must come from **your Firebase console**; do not copy the examples literally. If Firebase also provides `storageBucket`, `messagingSenderId`, or `measurementId`, you don't need them for this simple game.

**A Firebase Web config is a public app identifier, not a service-account secret.** Never add Firebase Admin SDK credentials, private keys, or service-account JSON to this public GitHub repository. The Realtime Database security rules above are essential.

Commit the edited `firebase-config.js` to GitHub `main`. Then refresh the deployed page with a hard reload so the new config loads.

## 6. Three-player test

All three players open the **same GitHub Pages URL**, ending in `/normal-day-exe/free-city/` and with the same `room` configuration. Choose an avatar and enter the city.

- Once signed in and connected, the upper-left status shows `ONLINE 1 / 30`; with all three in the world it should update to `ONLINE 3 / 30`.
- Move player A: players B/C should see the avatar moving.
- Open different locations, approach golden markers, press **E** / **INTERACT**, and choose an odd/question action: everyone should see the same shared city instability change.
- Close player C's tab: after a short network delay the online count should drop to two (the database registers `onDisconnect().remove()` to clean up presence).

These counts are best-effort presence indicators, **not** an enforceable server-side admission limit. Test on separate browsers/devices rather than relying only on tabs.

## Common issues

| Display | Check |
| --- | --- |
| `SOLO MODE` | `firebase-config.js` is still a placeholder or the browser cached the old file. |
| `CONNECTING…` forever | Check internet access, Firebase web SDK load, database reachability, and Anonymous Authentication. |
| `NETWORK ERROR` / `auth/operation-not-allowed` | Anonymous sign-in is disabled. |
| `PERMISSION_DENIED` | Realtime Database Rules were not published, or the game is pointed at another database/project. |
| All players show `ONLINE 1` | Confirm all use the same URL, database config and `room`; check the Firebase Realtime Database Data tab. |
| GitHub Pages URL shows 404 | Enable GitHub Pages under repository Settings → Pages with `main` / `/(root)`, then verify the published URL in GitHub. |

**After testing:** Firebase console → Realtime Database → Data → `freecity/rooms/classroom-test` to inspect or delete test records. For a public classroom launch, add App Check, stronger admission controls and abuse protections.

References: https://firebase.google.com/docs/auth/web/anonymous-auth · https://firebase.google.com/docs/database/web/offline-capabilities · https://firebase.google.com/docs/database/security .
