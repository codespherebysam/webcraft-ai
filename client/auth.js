import {
    auth,
    provider,
    db
} from './firebase.js';

import {
    signInWithPopup,
    signOut,
    onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const loginBtn =
document.getElementById('loginBtn');

const creditsCount =
document.getElementById('creditsCount');

/* =========================
   LOGIN / LOGOUT
========================= */

loginBtn.addEventListener('click', async () => {

    // LOGOUT
    if(loginBtn.dataset.logged === 'true'){

        await signOut(auth);

        return;
    }

    try{

        const result =
        await signInWithPopup(auth, provider);

        const user = result.user;

        const userRef =
        doc(db, 'users', user.uid);

        const snap =
        await getDoc(userRef);

        // NEW USER
        if(!snap.exists()){

            await setDoc(userRef, {

                name:user.displayName,

                email:user.email,

                credits:20

            });

            window.currentCredits = 20;
        }

    }

    catch(err){

        console.log(err);

        alert(err.message);
    }

});

/* =========================
   AUTO LOGIN
========================= */

onAuthStateChanged(auth, async(user)=>{

    if(user){

        const userRef =
        doc(db,'users',user.uid);

        const snap =
        await getDoc(userRef);

        const data = snap.data();

        window.currentUser = user;

        window.currentCredits =
        data.credits || 0;

        showLoggedInUI(user,data);

    }

    else{

        window.currentUser = null;

        window.currentCredits = 0;

        showLoggedOutUI();
    }

});

/* =========================
   UPDATE CREDITS
========================= */

window.updateCredits = async function(){

    if(!window.currentUser) return;

    const newCredits =
    window.currentCredits - 1;

    const userRef =
    doc(db,'users',window.currentUser.uid);

    await updateDoc(userRef,{
        credits:newCredits
    });

    window.currentCredits = newCredits;

    creditsCount.innerText =
    newCredits;
}

/* =========================
   UI
========================= */

function showLoggedInUI(user,data){

    loginBtn.innerText =
    'Logout';

    loginBtn.dataset.logged = 'true';

    creditsCount.innerText =
    data.credits || 0;
}

function showLoggedOutUI(){

    loginBtn.innerText =
    'Login With Google';

    loginBtn.dataset.logged = 'false';

    creditsCount.innerText = 0;
}