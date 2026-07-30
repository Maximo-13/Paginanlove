/* =====================================
        ELEMENTOS DEL DOM
===================================== */

const screens = document.querySelectorAll(".screen");


const home = document.getElementById("home");
const letter = document.getElementById("letter");
const gallery = document.getElementById("gallery");
const reasons = document.getElementById("reasons");
const gift = document.getElementById("gift");
const finalScreen = document.getElementById("final");



const startButton = document.getElementById("startButton");

const nextGallery = document.getElementById("nextGallery");

const nextReasons = document.getElementById("nextReasons");

const nextGift = document.getElementById("nextGift");

const goFinal = document.getElementById("goFinal");


const music = document.getElementById("music");



/* =====================================
        CAMBIAR PANTALLA
===================================== */

function changeScreen(nextScreen){

    screens.forEach(screen=>{

        screen.classList.remove("active");

    });


    nextScreen.classList.add("active");

}



/* =====================================
        INICIO
===================================== */

startButton.addEventListener("click",()=>{


    changeScreen(letter);

    // play music on user interaction (start)
    music.play().catch(()=>{

        console.log("El navegador bloqueó la música");

    });


});


// Abrir sobre al hacer clic y comenzar la escritura
const envelopeEl = document.querySelector('.envelope');

if(envelopeEl){

    envelopeEl.addEventListener('click', ()=>{

        if(envelopeEl.classList.contains('open')) return;

        envelopeEl.classList.add('open');

        // start typing after opening
        startTyping();

    });

}

// Mostrar el botón de galería cuando termina la escritura
document.addEventListener('typingFinished', ()=>{

    if(nextGallery) nextGallery.style.display = 'block';

});



/* =====================================
        CARTA -> GALERÍA
===================================== */


nextGallery.addEventListener("click",()=>{


    changeScreen(gallery);


    showPhotos();


});



/* =====================================
        GALERÍA -> RAZONES
===================================== */


nextReasons.addEventListener("click",()=>{

    changeScreen(reasons);

    if(typeof showReason === 'function'){
        showReason();
    }

});



/* =====================================
        RAZONES -> CAJA SORPRESA
===================================== */


nextGift.addEventListener("click",()=>{


    changeScreen(gift);


});



/* =====================================
        CAJA -> FINAL
===================================== */


goFinal.addEventListener("click",()=>{


    changeScreen(finalScreen);



    setTimeout(()=>{


        startFinal();


    },1500);


});