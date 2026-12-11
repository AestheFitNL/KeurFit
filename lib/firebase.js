
import { initializeApp, getApps, getApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBNGkhaoog7iVJxGPef9_7YoNtGLyJhd3I",
  authDomain: "keurfit.firebaseapp.com",
  projectId: "keurfit",
  storageBucket: "keurfit.firebasestorage.app",
  messagingSenderId: "363915011819",
  appId: "1:363915011819:web:982ce07bea45d6d5e780ae",
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);
