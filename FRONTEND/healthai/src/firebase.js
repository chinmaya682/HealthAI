// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDjuBjYcJjwa9mXtJWoYOY24et6kmgBsbg",
  authDomain: "ai-healthcare-53219.firebaseapp.com",
  projectId: "ai-healthcare-53219",
  storageBucket: "ai-healthcare-53219.firebasestorage.app",
  messagingSenderId: "789682717783",
  appId: "1:789682717783:web:7eda0f43aa92b906b28f12",
  measurementId: "G-ERPGC7QRBC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);