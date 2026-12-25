import{initializeApp}from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import{getFirestore,collection,addDoc}from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBCMZaa4qTQcFe19tzgGBS0olAhoBKe3nw",
  authDomain: "fir-learning-264e9.firebaseapp.com",
  projectId: "fir-learning-264e9",
  storageBucket: "fir-learning-264e9.firebasestorage.app",
  messagingSenderId: "1006702901762",
  appId: "1:1006702901762:web:56826aeca6dae868c1c51b"
};

const app=initializeApp(firebaseConfig);
const db=getFirestore(app);

const saveBtn=document.getElementById("save-btn");
const nameInput=document.getElementById("name");
const ageInput=document.getElementById("age");


saveBtn.addEventListener("click",()=>{
    const userData={
        name: nameInput.value,
        age: parseInt(ageInput.value)
        
    };
            
    addDoc(collection(db,"users"),userData);
    nameInput.value="";
    ageInput.value="";

});

