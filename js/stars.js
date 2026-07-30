/* ===========================
   GENERADOR DE ESTRELLAS
=========================== */

const starsContainer = document.getElementById("stars");

const totalStars = 250;

for(let i = 0; i < totalStars; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    // Tamaño aleatorio

    const random = Math.random();

    if(random < 0.25){

        star.classList.add("small");

    }else if(random < 0.80){

        star.classList.add("medium");

    }else{

        star.classList.add("big");

    }

    // Posición

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    // Duración de animación

    star.style.animationDuration = (4 + Math.random() * 8) + "s";

    // Retraso para que no brillen todas juntas

    star.style.animationDelay = (Math.random() * 8) + "s";

    // Opacidad

    star.style.opacity = 0.2 + Math.random();

    starsContainer.appendChild(star);

}

/* ===========================
   ESTRELLAS FUGACES
=========================== */

function shootingStar(){

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.top = Math.random() * 50 + "%";

    star.style.left = "-200px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(shootingStar,8000);