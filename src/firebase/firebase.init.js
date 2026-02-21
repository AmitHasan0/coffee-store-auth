// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpt9vi26cW4TzLJm8I30TyPb9en_kpMdE",
  authDomain: "coffee-store-app-705e5.firebaseapp.com",
  projectId: "coffee-store-app-705e5",
  storageBucket: "coffee-store-app-705e5.firebasestorage.app",
  messagingSenderId: "230587933606",
  appId: "1:230587933606:web:93035bca0dcf00e711e567",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
