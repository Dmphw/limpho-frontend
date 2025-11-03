// src/firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

/* -------------------------------------------------
   YOUR Firebase configuration (copy-pasted from console)
   ------------------------------------------------- */
const firebaseConfig = {
  apiKey: "AIzaSyCdT2XVa2Jh5FqDTZSsTgoS1AB9-2_kyOs",
  authDomain: "movie-review-a978b.firebaseapp.com",
  projectId: "movie-review-a978b",
  storageBucket: "movie-review-a978b.firebasestorage.app",
  messagingSenderId: "505991674117",
  appId: "1:505991674117:web:bbb17674b8fcfa5ce39f6c",
  measurementId: "G-5LN9T4RBEV"
};

/* -------------------------------------------------
   Initialise Firebase
   ------------------------------------------------- */
const app = initializeApp(firebaseConfig);

/* -------------------------------------------------
   Export the services your app needs
   ------------------------------------------------- */
export const auth = getAuth(app);          // <-- REQUIRED for AuthContext
export const db = getFirestore(app);       // <-- REQUIRED for Firestore (reviews)
export const analytics = getAnalytics(app); // optional – keep if you want analytics