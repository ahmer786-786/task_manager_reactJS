import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import {
  FIREBASE_API_KEY,
  FIREBASE_AppId,
  FIREBASE_AuthDomain,
  FIREBASE_MessagingSenderId,
  FIREBASE_ProjectId,
  FIREBASE_StorageBucket,
} from "../config/conf";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AuthDomain,
  projectId: FIREBASE_ProjectId,
  storageBucket: FIREBASE_StorageBucket,
  messagingSenderId: FIREBASE_MessagingSenderId,
  appId: FIREBASE_AppId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// for authentication
export const auth = getAuth(app);

// for accessing firestore
export const db = getFirestore(app);
