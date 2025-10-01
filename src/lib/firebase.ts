// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-520604467-90494",
  "appId": "1:231962893025:web:b960baa72b0fa4800f35a0",
  "apiKey": "AIzaSyDPAiK2VHRPkWaxhGpw6rK4oNdt_k3RkSs",
  "authDomain": "studio-520604467-90494.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "231962893025"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const db = getFirestore(app);
