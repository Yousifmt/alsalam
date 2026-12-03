// Firebase connection (project: al-salam-training). The values come from .env locally and from the
// host's environment variables when deployed. They are public identifiers, not secrets: access to
// the data is controlled by the Firestore security rules (see firestore.rules).
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Created on first use (in the browser), never while the server is building or rendering a page.
const app = () => (getApps().length ? getApp() : initializeApp(config));

export const db = () => getFirestore(app());
export const auth = () => getAuth(app());
