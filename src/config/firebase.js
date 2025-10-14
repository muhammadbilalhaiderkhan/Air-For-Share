import { initializeApp } from "firebase/app";
import { getFirestore,doc, setDoc,getDocFromCache ,getDoc,deleteDoc} from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyD6dbfsjiUEGTRFR0sxer6JB15BFvzjtOk",
  authDomain: "airforshare-clone-376a3.firebaseapp.com",
  projectId: "airforshare-clone-376a3",
  storageBucket: "airforshare-clone-376a3.firebasestorage.app",
  messagingSenderId: "648184004877",
  appId: "1:648184004877:web:d02bed44015059667bf044",
  measurementId: "G-T5G0B094N3"
};
  const app = initializeApp(firebaseConfig)  
  const db = getFirestore(app);

  export {
    doc,setDoc,db,getDocFromCache,getDoc,deleteDoc
  }