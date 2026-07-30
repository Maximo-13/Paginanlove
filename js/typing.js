/* =====================================
        EFECTO MAQUINA DE ESCRIBIR
===================================== */

const typingText = document.getElementById("typingText");

const message = `

Desde que llegaste a mi vida, todo comenzó a tener más sentido.

No puedo prometerte un camino perfecto, pero sí un corazón que siempre intentará hacerte feliz.

Gracias por cada sonrisa, por cada abrazo y por cada momento que hemos compartido.

Esta página es una pequeña muestra de todo lo que significas para mí.

Te amo muchísimo. ❤️

`;

let index = 0;
let typingStarted = false;

function typeLetter(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter,45);

    }

}

// Dispatch an event when typing completes
function finishTyping(){

    const ev = new Event('typingFinished');

    document.dispatchEvent(ev);

}

// Modify typeLetter to call finishTyping when done
function typeLetter(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter,45);

    } else {

        finishTyping();

    }

}

/* =====================================
      INICIAR SOLO UNA VEZ
===================================== */

function startTyping(){

    if(typingStarted) return;

    typingStarted = true;

    typeLetter();

}