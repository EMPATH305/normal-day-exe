# REAL CITY — one shared world, two viewpoints

**Your life. Your choice.** An original interactive classroom game about routine, independent thought, the illusion of choice, and a city that is friendlier than it ought to be.

**Play:** https://empath305.github.io/normal-day-exe/

The website now opens **one unified game** at `/free-city/`. It combines:

- A collaborative top-down pixel city with avatars, roaming NPCs, vehicles, emotes and live Firebase Realtime Database multiplayer.
- An in-game **first-person daily-life layer** launched immediately after creating your avatar, accessible again via **MY LIFE** in the city HUD.
- Six repeating life chapters (residence, breakfast, university class, convenience store, food-service shift, evening), plus THE OTHER SIDE, campus and a place to rest.
- Physical hidden actions: erase a prewritten breakfast order, tear textbook pages, use a fictional spatial portal, wash a job title from a badge, and examine the recursive REAL CITY computer.
- Narrative discoveries saved on your device; once authenticated, key events enter the same shared Firebase city incident feed.

## How to play

1. Visit the single link above. Make an avatar and select **ENTER FREE CITY**.
2. The day begins in first person in your residence. Examine people and objects; use **CONTINUE THE DAY** or deliberately depart from the routine.
3. Select **← RETURN TO THE CITY** to rejoin the pixel multiplayer city. Other players remain connected while you are inside your daily-life scenes.
4. Use **MY LIFE** to resume your personal story; when approaching the city café, bank, park or beach, press **E / INTERACT** and **STEP INSIDE THIS PLACE** to enter its first-person counterpart.
5. Completing a new significant hidden interaction contributes a shared municipal incident; it does not reveal a visible awakening meter or automatically tell you how to solve scenes.
6. Daily notes, discoveries, choices and date persist through reloads in localStorage. Every new day repeats the scheduled itinerary until you choose otherwise.

## GitHub structure

- `free-city/index.html` — **the** game: avatar, pixel city and Firebase.
- `free-city/life/` — first-person scenes, art and interactive narrative **embedded inside** the game.
- `free-city/life-bridge.js` and `life-bridge.css` — avatar ↔ first person, persistence, shared incident bridge.
- `free-city/story.js` — absurdist interactions at city venues.
- `free-city/firebase-config.js` and `firebase.database.rules.json` — authenticated three-person test.
- `real-city/legacy.html` and `archive/normal-day-original.html` — historical standalones kept for recovery; neither is part of the new public experience.
- `/real-city/` and root `/` both redirect to `/free-city/`.

## Firebase and security

The game uses Firebase Anonymous Authentication, Realtime Database, `onDisconnect` presence and a common room. See [free-city/FIREBASE_SETUP.md](free-city/FIREBASE_SETUP.md).

- Visible presence and player movement are shared across devices.
- Key first-person discoveries contribute events to the shared city, but the first-person scene is **not** an avatar-synchronized 3D MMO.
- The apparent 30-player cap is advisory. For public use, plan abuse protection, server-side capacity and App Check.
- Do not commit service-account secrets.

## QA

The source has automated JavaScript syntax and integration checks through GitHub Actions. Real-device testing of iframe transitions, touch gestures and three-player concurrent narrative events is still required.

Original story/artwork inspired by themes in *Free Guy*, *The Truman Show* and *Bolt*, without copying protected film assets or music.
