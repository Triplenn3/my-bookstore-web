import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD-OP_HEe0gOEb1O8R4MxEKXrGsXGcyDmY",
  authDomain: "mybook-store-55562.firebaseapp.com",
  projectId: "mybook-store-55562",
  storageBucket: "mybook-store-55562.firebasestorage.app",
  messagingSenderId: "434130601544",
  appId: "1:434130601544:web:cc22787f774dddf1c4ba7d",
  measurementId: "G-YL9VYTWMNP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Cloud Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
