// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCC6IRVNIMnrMZribm0C6T6YIQ1Ht5lQZg",
  authDomain: "jobflow-8d1a0.firebaseapp.com",
  projectId: "jobflow-8d1a0",
  storageBucket: "jobflow-8d1a0.appspot.com",
  messagingSenderId: "290056821589",
  appId: "1:290056821589:web:88c65c829350b81393eddc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export {
  app,
  auth,
  db,
  analytics,
  googleProvider,
  signInWithPopup,
  signOut,
  doc,
  setDoc,
  getDoc
};