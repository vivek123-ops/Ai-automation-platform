// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3xzSGbc09v8g5wCh2QwDdEDHlLA1yYSI",
  authDomain: "ai-automation-35a7c.firebaseapp.com",
  projectId: "ai-automation-35a7c",
  storageBucket: "ai-automation-35a7c.firebasestorage.app",
  messagingSenderId: "5437511207",
  appId: "1:5437511207:web:cee55543e99c022b146002",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
