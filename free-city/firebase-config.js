/* NORMAL DAY.exe / Free City — public Firebase Web configuration.
 * 1. Create a separate Firebase project.
 * 2. Enable Authentication > Anonymous and Realtime Database.
 * 3. Copy the Web App's firebaseConfig fields below (including the exact databaseURL).
 * 4. Publish the rules from free-city/firebase.database.rules.json in Realtime Database > Rules.
 * Web config is not a secret; NEVER paste service-account JSON or admin credentials here.
 */
window.FREE_CITY_FIREBASE = {
  config: {
    apiKey: "AIzaSyBrH-sXRB16dpbhEcJYoPCJiimCR8XFP5A",
    authDomain: "normal-day-free-city.firebaseapp.com",
    databaseURL: "https://normal-day-free-city-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "normal-day-free-city",
    appId: "1:1031450317640:web:14e807b69481e8d8b997d"
  },
  room: "classroom-test"
};
