import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhJ8MOvz7z_70yeiW4cuT-WmXb8GkvcYE",
  authDomain: "lead-crm-b767e.firebaseapp.com",
  projectId: "lead-crm-b767e",
  storageBucket: "lead-crm-b767e.firebasestorage.app",
  messagingSenderId: "775965767656",
  appId: "1:775965767656:web:991e4c4ffca1ab7b28d65d",
  measurementId: "G-JB2T4FHLHB"
};

// Initialize Firebase only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
