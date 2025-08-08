// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCka-UH1X3ivxnDcvRkoPPHcpQ2kJ66ajI",
  authDomain: "notenest-fd344.firebaseapp.com",
  projectId: "notenest-fd344",
  storageBucket: "notenest-fd344.firebasestorage.app",
  messagingSenderId: "254429658211",
  appId: "1:254429658211:web:c407eecda3b5310d790c56"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};