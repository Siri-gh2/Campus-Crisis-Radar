import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "campus-crisis-radar.firebaseapp.com",
  projectId: "campus-crisis-radar",
  storageBucket: "campus-crisis-radar.appspot.com",
  messagingSenderId: "278455750631",
  appId: "1:278455750631:web:32c2ad36377a0e90713742",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
