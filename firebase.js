// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs } from "firebase/firestore";

// Your Firebase config (from Firebase console)
const firebaseConfig = {
  apiKey: "AIzaSyB76cIRo2kf6qnmyhNKnPjmsNnDPCdVXP4",
  authDomain: "new-code-c9caf.firebaseapp.com",
  projectId: "new-code-c9caf",
  storageBucket: "new-code-c9caf.firebasestorage.app",
  messagingSenderId: "658801433216",
  appId: "1:658801433216:web:86d2115d05955c714fa465",
  measurementId: "G-3CFNLCQ2QQ"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

export {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs
};
