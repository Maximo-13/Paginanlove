const photos = document.querySelectorAll(".photos img");
const galleryEnding=document.getElementById("galleryEnding");
/*=========================
      APARECER FOTOS
=========================*/

function showPhotos(){

    const gallery = document.querySelector('.photos');

    if(!gallery) return;

    gallery.classList.remove('dim');

    photos.forEach((photo,index)=>{

        photo.style.left='auto';
        photo.style.top='auto';
        photo.style.position='static';
        photo.style.opacity=1;
        photo.style.transform='translateY(0) rotate(0deg)';

        setTimeout(()=>{
            photo.style.opacity=1;
            photo.style.transform='translateY(0) rotate(0deg)';
        }, index * 180);

    });

    setTimeout(formHeart, 2200);

}

/*=========================
      FORMAR CORAZÓN
=========================*/

function formHeart(){

    const gallery = document.querySelector('.photos');

    if(!gallery) return;

    gallery.classList.add('dim');

    photos.forEach((photo)=>{
        photo.style.left='auto';
        photo.style.top='auto';
        photo.style.position='static';
        photo.style.transform='scale(.95) rotate(0deg)';
    });

    setTimeout(()=>{

        if(galleryEnding){
            galleryEnding.classList.add('show');
        }

        createHearts();

    },1200);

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