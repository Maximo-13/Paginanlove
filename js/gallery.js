const photos = document.querySelectorAll(".photos img");
const galleryEnding=document.getElementById("galleryEnding");
/*=========================
      APARECER FOTOS
=========================*/

function showPhotos(){

    photos.forEach((photo,index)=>{

        photo.style.left=Math.random()*700+"px";
        photo.style.top=Math.random()*450+"px";

        setTimeout(()=>{

            photo.style.opacity=1;

            photo.style.transform="translateY(0) rotate("+(Math.random()*20-10)+"deg)";

        },index*350);

    });

    setTimeout(formHeart,9500);

}

/*=========================
      FORMAR CORAZÓN
=========================*/

function formHeart(){

    const centerX=450;
    const centerY=280;

    photos.forEach((photo,i)=>{

        const t=(Math.PI*2/photos.length)*i;

        const x=16*Math.pow(Math.sin(t),3);

        const y=
        13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t);

        photo.style.left=(centerX+x*18)+"px";

        photo.style.top=(centerY-y*18)+"px";

        photo.style.transform="scale(.9) rotate(0deg)";

    });

    setTimeout(()=>{

        document.querySelector(".photos").classList.add("dim");

        createHearts();

        galleryEnding.classList.add("show");

    },2200);

}

/*========================================
        LLUVIA DE CORAZONES
========================================*/

function createHearts(){

    for(let i=0;i<80;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.className="heartRain";

        heart.style.left=Math.random()*100+"vw";

        heart.style.animationDelay=Math.random()*5+"s";

        heart.style.fontSize=(18+Math.random()*22)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    }

}

/* ===========================
   VISOR DE IMÁGENES
   Permite abrir la imagen en pantalla grande al hacer click
=========================== */

const imageViewer = document.getElementById('imageViewer');
const closeViewer = document.getElementById('closeViewer');
const viewerImage = document.getElementById('viewerImage');

photos.forEach(photo => {

    photo.addEventListener('click', () => {

        if(!viewerImage || !imageViewer) return;

        viewerImage.src = photo.src;

        imageViewer.style.display = 'flex';

    });

});

if(closeViewer){

    closeViewer.addEventListener('click', () => {

        imageViewer.style.display = 'none';

        viewerImage.src = '';

    });

}

// click outside image to close
if(imageViewer){

    imageViewer.addEventListener('click', (e) => {

        if(e.target === imageViewer) {

            imageViewer.style.display = 'none';

            viewerImage.src = '';

        }

    });

}