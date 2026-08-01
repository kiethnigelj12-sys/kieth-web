// Firebase App
import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";


// Firestore
import { 
    getFirestore,
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp

} 
from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";



// Firebase Configuration

const firebaseConfig = {

apiKey: "AIzaSyCHfvubEANR_HUWp12Sf4UOfGkxGPoTdZY",

authDomain: "nigel-web.firebaseapp.com",

projectId: "nigel-web",

storageBucket: "nigel-web.firebasestorage.app",

messagingSenderId: "26848534137",

appId: "1:26848534137:web:5f6c8d3b5b9042d3077ea8",

measurementId: "G-HXG6DD86V7"

};




// Initialize Firebase

const app = initializeApp(firebaseConfig);



// Initialize Firestore

const db = getFirestore(app);





export {

db,

collection,

addDoc,

deleteDoc,

doc,

onSnapshot,

query,

orderBy,

serverTimestamp

};