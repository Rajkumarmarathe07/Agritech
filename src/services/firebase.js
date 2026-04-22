/* ============================================================
   FIREBASE INITIALIZATION (Optional)
   This app uses localStorage for authentication.
   Firebase is optional and not required for the app to work.
   ============================================================ */

// Note: Firebase is not required for this app as we use localStorage for auth
// If you want to add Firebase features, update the env variables and uncomment below

// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';
// import { getAuth } from 'firebase/auth';
// import { getStorage } from 'firebase/storage';
// import { getAnalytics } from 'firebase/analytics';

// Firebase Config - Add your credentials in .env.local
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
//   projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
//   storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId: import.meta.env.VITE_FIREBASE_APP_ID,
//   measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
// };

// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);
// export const auth = getAuth(app);
// export const storage = getStorage(app);
// export const analytics = getAnalytics(app);

// For now, export null values so imports don't break
export const db = null;
export const auth = null;
export const storage = null;
export const analytics = null;
export default null;
