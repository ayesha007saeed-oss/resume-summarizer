import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; // Ye line zaroori hai

const firebaseConfig = {
  apiKey: process.env.REACT_APP_RESUME_FIREBASE_KEY,
  authDomain: process.env.REACT_APP_RESUME_AUTH_DOMAIN,
  databaseURL: process.env.REACT_APP_RESUME_DB_URL,
  projectId: process.env.REACT_APP_RESUME_PROJECT_ID,
  storageBucket: process.env.REACT_APP_RESUME_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_RESUME_SENDER_ID,
  appId: process.env.REACT_APP_RESUME_APP_ID,
  measurementId: process.env.REACT_APP_RESUME_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 1. Auth ko initialize karein
export const auth = getAuth(app); 

// 2. Firestore Database ko initialize aur export karein
// Ye hi wo "db" hai jo Dashboard.js dhoond raha hai
export const db = getFirestore(app); 

export default app;