
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-9be18.firebaseapp.com",
  projectId: "interviewiq-9be18",
  storageBucket: "interviewiq-9be18.firebasestorage.app",
  messagingSenderId: "439843208446",
  appId: "1:439843208446:web:fc497373a3f2cfad8ef9af"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}