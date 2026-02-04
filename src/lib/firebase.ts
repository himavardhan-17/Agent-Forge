import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC9hmnf1uRSwK2aEIKzQpcyj22GyaFKY6k",
  authDomain: "agentforge-af647.firebaseapp.com",
  projectId: "agentforge-af647",
  storageBucket: "agentforge-af647.firebasestorage.app",
  messagingSenderId: "123153875315",
  appId: "1:123153875315:web:10288402a47cc823128506",
  measurementId: "G-TD84CL8ZF0"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };
