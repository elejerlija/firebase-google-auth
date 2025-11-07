import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD-ikCOEJktMXwr1D3wQnsWeWzEqIp_lII",
  authDomain: "fir-auth-1bd1d.firebaseapp.com",
  projectId: "fir-auth-1bd1d",
  storageBucket: "fir-auth-1bd1d.firebasestorage.app",
  messagingSenderId: "723142416403",
  appId: "1:723142416403:web:b5a899f8b84d5b4fa2c7e6",
  measurementId: "G-STB54T7QY4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
