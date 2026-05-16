import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyC3B-48x2GZPGj8T5BMlYeEvBH_ZTPmsYo",

  authDomain: "webcraft-ai-5d264.firebaseapp.com",

  projectId: "webcraft-ai-5d264",

  storageBucket: "webcraft-ai-5d264.appspot.com",

  messagingSenderId: "679846541282",

  appId: "1:679846541282:web:fb8bf420f5146f51dfebbb",

  measurementId: "G-P3CR935D45"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const provider = new GoogleAuthProvider();