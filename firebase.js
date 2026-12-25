import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDL40wUF8ZFJ1sOtiAr6D8X2yMdElz9I2M",
  authDomain: "nexo-83130.firebaseapp.com",
  projectId: "nexo-83130",
  storageBucket: "nexo-83130.firebasestorage.app",
  messagingSenderId: "572849981362",
  appId: "1:572849981362:web:3150af11e4747d0b2846ab"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);

export { app, auth, db, storage };
