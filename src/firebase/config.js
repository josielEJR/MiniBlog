// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBGdlmV77AONHzoRiltMD6nJISOiEi0C2Y",
    authDomain: "mini-blog-jr.firebaseapp.com",
    projectId: "mini-blog-jr",
    storageBucket: "mini-blog-jr.firebasestorage.app",
    messagingSenderId: "438308211079",
    appId: "1:438308211079:web:912b05dee0d1ac7268eb22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (banco de dados)
const db = getFirestore(app);

export { db, app }; 