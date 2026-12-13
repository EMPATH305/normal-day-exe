/* NORMAL DAY.exe / Free City — public Firebase Web configuration.
 * 1. Create a separate Firebase project.
 * 2. Enable Authentication > Anonymous and Realtime Database.
 * 3. Copy the Web App's firebaseConfig fields below (including the exact databaseURL).
 * 4. Publish the rules from free-city/firebase.database.rules.json in Realtime Database > Rules.
 * Web config is not a secret; NEVER paste service-account JSON or admin credentials here.
 */
window.FREE_CITY_FIREBASE = {
  config: {
    apiKey: "PASTE_YOUR_FIREBASE_WEB_API_KEY",
    authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://PASTE_YOUR_DATABASE_URL",
    projectId: "PASTE_PROJECT_ID",
    appId: "PASTE_YOUR_APP_ID"
  },
  room: "classroom-test"
};
