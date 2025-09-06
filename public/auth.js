// auth.js
import { auth, googleProvider, signInWithPopup, signInWithEmailAndPassword, signOut } from './firebase';

// Sign in with Google
export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user; // contains uid, displayName, email, photoURL
};

// Sign in with Email & Password
export const signInWithEmail = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

// Sign out
export const logOut = async () => {
  await signOut(auth);
};
