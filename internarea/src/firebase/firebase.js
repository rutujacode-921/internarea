// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdl615KnwbGa4JIXl0X4KrOBpnHfltC2c",
  authDomain: "internshala-9e300-8b2e8.firebaseapp.com",
  projectId: "internshala-9e300-8b2e8",
  storageBucket: "internshala-9e300-8b2e8.firebasestorage.app",
  messagingSenderId: "40179803160",
  appId: "1:40179803160:web:c441768964860a6eafcf6d",
  measurementId: "G-GLFLQ3BTPC",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };
