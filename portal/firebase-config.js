// TRIKNO Partner Portal - Live Firebase Configuration & Account Store
window.TRIKNO_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCeJ5E2sKpnXdFhm287RnfMhJklaZbzypM",
  authDomain: "trikno-portal.firebaseapp.com",
  databaseURL: "https://trikno-portal-default-rtdb.firebaseio.com",
  projectId: "trikno-portal",
  storageBucket: "trikno-portal.firebasestorage.app",
  messagingSenderId: "997862084206",
  appId: "1:997862084206:web:ba6f387869a64c4463a07f",
  measurementId: "G-0T63ZJ1ZLH"
};

// Auto-initialize Firebase SDK
if (typeof firebase !== 'undefined' && firebase.initializeApp) {
  try {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(window.TRIKNO_FIREBASE_CONFIG);
      console.log("Firebase connected successfully: trikno-portal");
    }
  } catch (e) {
    console.warn("Firebase initialization:", e);
  }
}

// Built-in Seed Accounts (Admin accounts)
// These accounts work in all environments: Localhost, Vercel & Live cPanel domain
window.TRIKNO_INITIAL_ACCOUNTS = [
  { email: "admin@trikno.ch", password: "Trikno#2026!Admin", role: "admin", name: "Administrator" },
  { email: "mfuchs@trikno.ch", password: "Mark@123", role: "admin", name: "Mark Fuchs" }
];
