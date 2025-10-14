import { initializeApp } from "firebase/app";
import { getFirestore,doc, setDoc,getDocFromCache ,getDoc,deleteDoc} from "firebase/firestore";
const firebaseConfig = {
    apiKey: "AIzaSyBDS_UCV9PCvjPEnVwkbl-zSe7YVElUIf8",
    authDomain: "instantsharing-aa79d.firebaseapp.com",
    projectId: "instantsharing-aa79d",
    storageBucket: "instantsharing-aa79d.firebasestorage.app",
    messagingSenderId: "527511407153",
    appId: "1:527511407153:web:784f718052ef431c282310",
    measurementId: "G-Y27SLSRRL3"
  };
  const app = initializeApp(firebaseConfig)  
  const db = getFirestore(app);

  export {
    doc,setDoc,db,getDocFromCache,getDoc,deleteDoc
  }