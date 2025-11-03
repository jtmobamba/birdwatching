import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { getDatabase, set, ref, push, get, remove, onValue } from 'firebase/database';
import { API_KEY, AUTH_DOMAIN, DB_URL, PROJECT_ID, STORAGE_BUCKET, MSG_SENDER_ID, APP_ID, MEASUREMENT_ID } from '@env';

//Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB5rCmhBs9n8fJXPhBvs3Tw1htSNxTR9m4",
  authDomain: "birdwatching-38adc.firebaseapp.com",
  projectId: "birdwatching-38adc",
  storageBucket: "birdwatching-38adc.firebasestorage.app",
  messagingSenderId: "22885801981",
  appId: "1:22885801981:web:da17480de41a6799a14394"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database, signInWithEmailAndPassword, createUserWithEmailAndPassword, set, ref, get, remove, push, onValue };