import { initializeApp } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7TfCUe47Utw9B1DXzw22Ki_GdRK9DgHo",
  authDomain: "e-gram-panchayat-7d81e.firebaseapp.com",
  projectId: "e-gram-panchayat-7d81e",
  storageBucket: "e-gram-panchayat-7d81e.firebasestorage.app",
  messagingSenderId: "949037103164",
  appId: "1:949037103164:web:2e8131315e8b6a59a8ab39"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
