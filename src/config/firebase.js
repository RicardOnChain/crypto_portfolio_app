// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD_3cy_Bdhxib_3WD-oFuKncG-p2tCcSJg",
  authDomain: "crypto-portfolio-app-183c5.firebaseapp.com",
  projectId: "crypto-portfolio-app-183c5",
  storageBucket: "crypto-portfolio-app-183c5.firebasestorage.app",
  messagingSenderId: "990938905050",
  appId: "1:990938905050:web:a8a8ba778962c611e128e3",
  measurementId: "G-YEVSLDMZTV"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth

export const auth = getAuth(app)
