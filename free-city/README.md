# REAL CITY — Single live multiplayer entry

## 手機展示準備（2026-12-15）

- 使用同一個正式網址 `https://empath305.github.io/normal-day-exe/free-city/`，不必下載 App。
- **直向可以遊玩**：不再用全螢幕旋轉提示擋住遊戲；橫向仍可獲得更寬的地圖視野。
- 左下搖桿移動，亦可點擊地面前往目的地；右側是表情／說話／推的按鈕。右上角的 **?** 可以重開手機操作指南。
- 點擊建築並不能直接傳送：要走到門口進入。室內第一人稱場景可點擊或拖曽物件；直向的對話會移到遊戲畫面下方，橫向則顯示在右側。
- iPhone Safari 與 Android Chrome 預期都可使用，**仍須用真機確認手勢、音效權限、效能及 Firebase 多人連線**；自動化模擬不能取代實測。
- 重要修正：只有戶外海水範圍內的玩家才會產生水面效果。THE OTHER SIDE 與其他室內房間的玩家不再出現海水遮蓋。
- 展示前請用至少兩部手機與一部電腦進入同一座城市：建立角色、彼此看見、走入室內、返回街道、切換直橫向；備一段遊戲操作錄影以防當天網路不穩。
- 班上若同時遊玩，現有介面設有 **30 人上限**；這不是伺服器強制保證的容量，正式展示前應測試實際同時在線人數。

QA：`node scripts/check-mobile-demo.mjs`（場景邊界與操作指南）及 `node scripts/check-mobile-browser.mjs`（真正 Chromium 觸控模式模擬）。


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
