// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9wuaz2Pq8mbYuu2bvzgEKgOrfs8oYraM",
  authDomain: "authentification-app-8549c.firebaseapp.com",
  projectId: "authentification-app-8549c",
  storageBucket: "authentification-app-8549c.firebasestorage.app",
  messagingSenderId: "770065674203",
  appId: "1:770065674203:web:1234347b4081fa3f50c1fe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);