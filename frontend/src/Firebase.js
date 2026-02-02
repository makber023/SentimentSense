import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIFusQPaBDKpzJqJ5d4Xb1hb87VjoxMTE",
  authDomain: "sentimentsense-7bd97.firebaseapp.com",
  projectId: "sentimentsense-7bd97",
  storageBucket: "sentimentsense-7bd97.appspot.com",
  messagingSenderId: "874396699050",
  appId: "1:874396699050:web:c6d0a19915a7565e1c83d3",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore(app);

const checkIfEmailExists = async (email) => {
  const usersRef = collection(db, "users");
  const q = query(usersRef, where("email", "==", email));

  const querySnapshot = await getDocs(q);
  return !querySnapshot.empty;
};

export { app, auth, db, checkIfEmailExists };
