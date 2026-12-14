// "X online" counter, powered by Firebase Realtime Database presence.
// Each open tab adds itself to /online and is removed automatically when it closes.
import { firebaseConfig } from "./firebase-config.js";

const badge = document.getElementById("online-badge");

if (badge && firebaseConfig && firebaseConfig.databaseURL) {
  const base = "https://www.gstatic.com/firebasejs/13.5.0/";
  Promise.all([import(base + "firebase-app.js"), import(base + "firebase-database.js")])
    .then(([appMod, db]) => {
      const app = appMod.initializeApp(firebaseConfig);
      const database = db.getDatabase(app);
      const onlineRef = db.ref(database, "online");

      // Register this visitor while connected
      db.onValue(db.ref(database, ".info/connected"), (snap) => {
        if (snap.val() !== true) return;
        const me = db.push(onlineRef);
        db.onDisconnect(me).remove().then(() => db.set(me, db.serverTimestamp()));
      });

      // Show the live count
      db.onValue(onlineRef, (snap) => {
        const n = snap.size;
        badge.querySelector(".n").textContent = n;
        badge.title = n + (n === 1 ? " person" : " people") + " on tutorrd right now";
        badge.hidden = false;
      });
    })
    .catch(() => { badge.hidden = true; });
}
