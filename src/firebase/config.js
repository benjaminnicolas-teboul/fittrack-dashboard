import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBnaURQ4Wqmdk1VIIpvt1Q-6EYZzfnhJTY",
  authDomain: "fittrack-dashboard-d0592.firebaseapp.com",
  projectId: "fittrack-dashboard-d0592",
  storageBucket: "fittrack-dashboard-d0592.firebasestorage.app",
  messagingSenderId: "837878362321",
  appId: "1:837878362321:web:56c14f32689cabbe87d5f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);