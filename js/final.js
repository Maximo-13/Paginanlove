/* =================================
        FINAL CON TEXTO
================================= */


const finalText = document.getElementById("finalText");


const finalMessage = `

Gracias por recorrer esta pequeña parte de mi corazón. ❤️

Sé que una página no puede demostrar todo lo que siento por ti,
pero hice esto para recordarte lo importante que eres para mí.

Gracias por cada sonrisa, cada abrazo y cada momento juntos.

`;


let finalIndex = 0;



function writeFinal(){


    if(finalIndex < finalMessage.length){


        finalText.innerHTML += finalMessage.charAt(finalIndex);


        finalIndex++;


        setTimeout(writeFinal,45);


    }


}



/* INICIAR FINAL */

function startFinal(){


    writeFinal();


    createFinalHearts();


}



/* CORAZONES */

function createFinalHearts(){


    for(let i=0;i<60;i++){


        const heart=document.createElement("div");


        heart.innerHTML="❤️";


        heart.className="heartRain";


        heart.style.left=Math.random()*100+"vw";


        heart.style.animationDelay=Math.random()*5+"s";


        document.body.appendChild(heart);


        setTimeout(()=>{


            heart.remove();


        },7000);


    }


}