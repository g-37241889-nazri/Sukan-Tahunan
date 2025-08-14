// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCu2CFE_VcBOH4eBkzxY3YKXJV2WarRXAw",
  authDomain: "kejohanan-sukan-tahunan.firebaseapp.com",
  projectId: "kejohanan-sukan-tahunan",
  storageBucket: "kejohanan-sukan-tahunan.firebasestorage.app",
  messagingSenderId: "283273481712",
  appId: "1:283273481712:web:7b39f46bf4abfb18f12135",
  databaseURL: "https://kejohanan-sukan-tahunan-default-rtdb.asia-southeast1.firebasedatabase.app",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
