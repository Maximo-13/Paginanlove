/* =====================================
        CAJA SORPRESA
===================================== */


const giftBox = document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");


giftBox.addEventListener("click",()=>{


    giftBox.classList.add("open");


    setTimeout(()=>{


        giftMessage.classList.add("show");


        createGiftHearts();


    },1000);


});



/* CORAZONES */

function createGiftHearts(){


    for(let i=0;i<50;i++){


        const heart=document.createElement("div");


        heart.innerHTML="❤️";


        heart.className="heartRain";


        heart.style.left=Math.random()*100+"vw";


        heart.style.animationDelay=Math.random()*3+"s";


        document.body.appendChild(heart);



        setTimeout(()=>{


            heart.remove();


        },7000);


    }

}
