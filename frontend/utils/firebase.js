// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "multi-agent-ai-62f2c.firebaseapp.com",
  projectId: "multi-agent-ai-62f2c",
  storageBucket: "multi-agent-ai-62f2c.firebasestorage.app",
  messagingSenderId: "652859403271",
  appId: "1:652859403271:web:1bbc191e5fe8181c59cea2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };