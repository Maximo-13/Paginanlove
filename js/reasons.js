/* =====================================
        100 RAZONES POR LAS QUE TE AMO
===================================== */


const reasonsList = [

"Amo tu sonrisa porque puede cambiar completamente mi día. ❤️",

"Amo tus besitos porque siempre logran sacarme una sonrisa.",

"Amo tus ojitos porque en ellos encuentro tranquilidad.",

"Amo la forma en la que me haces sentir especial.",

"Amo cómo te preocupas por mí incluso en los pequeños detalles.",

"Amo cada mensaje tuyo porque siempre alegra mi día.",

"Amo tu forma de ser, porque eres única para mí.",

"Amo cómo puedo ser yo mismo cuando estoy contigo.",

"Amo la confianza que hemos construido juntos.",

"Amo cada momento que compartimos, incluso los más simples.",

"Amo cuando me haces reír sin siquiera intentarlo.",

"Amo escuchar tu voz porque me transmite paz.",

"Amo cuando me cuentas tus cosas y me haces parte de tu mundo.",

"Amo cada abrazo tuyo porque siento que estoy en mi lugar seguro.",

"Amo cómo haces que un día normal se convierta en un recuerdo bonito.",

"Amo tu manera de demostrar cariño.",

"Amo tus detalles pequeños porque significan muchísimo para mí.",

"Amo la felicidad que traes a mi vida.",

"Amo la tranquilidad que siento cuando estoy contigo.",

"Amo la persona que eres y todo lo que representas.",

"Amo cómo me motivas a ser una mejor versión de mí.",

"Amo que puedas sacarme una sonrisa incluso cuando no estoy bien.",

"Amo tus ocurrencias porque hacen mi vida más divertida.",

"Amo cada risa que hemos compartido.",

"Amo la forma en la que me miras.",

"Amo cuando me extrañas y me lo haces saber.",

"Amo cuando me mandas un besito porque sé que pensaste en mí.",

"Amo guardar cada recuerdo que tenemos juntos.",

"Amo cada conversación contigo, aunque sea de cualquier cosa.",

"Amo la conexión que tenemos.",

"Amo que seas mi compañera en tantos momentos.",

"Amo la confianza que me das.",

"Amo sentir que puedo contar contigo.",

"Amo cómo haces que me sienta querido.",

"Amo tu lado tierno y cariñoso.",

"Amo cada parte de tu personalidad.",

"Amo tu forma de ver las cosas.",

"Amo tus pequeños gestos de amor.",

"Amo cuando intentas hacerme feliz.",

"Amo que seas una persona tan importante en mi vida.",

"Amo cada recuerdo que hemos creado juntos.",

"Amo nuestras conversaciones hasta tarde.",

"Amo cuando compartimos nuestras emociones.",

"Amo que puedas entenderme de una manera especial.",

"Amo cuando me apoyas.",

"Amo cuando celebras mis logros conmigo.",

"Amo que estés presente en mi vida.",

"Amo la forma en la que haces que mi corazón se sienta tranquilo.",

"Amo que seas alguien con quien puedo compartir mis sueños.",

"Amo cada momento donde simplemente estamos juntos.",

"Amo tu cariño porque es algo que valoro muchísimo.",

"Amo tus palabras bonitas porque se quedan conmigo.",

"Amo cuando me demuestras que te importo.",

"Amo que seas esa persona que quiero ver al final del día.",

"Amo cada sonrisa que me has regalado.",

"Amo cada beso que me has enviado.",

"Amo cada foto tuya que guardo con cariño.",

"Amo que hayas llegado a mi vida.",

"Amo todo lo que hemos aprendido juntos.",

"Amo cómo hemos crecido como pareja.",

"Amo los momentos difíciles que nos enseñaron a mejorar.",

"Amo que sigamos intentando construir algo bonito.",

"Amo tu paciencia conmigo.",

"Amo cuando me haces sentir acompañado.",

"Amo que puedas convertir momentos simples en algo especial.",

"Amo tu forma de quererme.",

"Amo cuando me haces sentir importante.",


"Amo cada instante que puedo compartir contigo.",

"Amo que seas parte de mis pensamientos diarios.",

"Amo cuando apareces y mejoras mi día.",

"Amo tu forma de demostrar amor.",

"Amo que tengas un lugar tan grande en mi corazón.",

"Amo tus mensajes porque siempre tienen un significado especial.",

"Amo cuando me sorprendes con pequeños detalles.",

"Amo la alegría que provocas en mí.",

"Amo sentir que tengo a alguien especial a mi lado.",

"Amo tus abrazos porque me hacen olvidar todo.",

"Amo tus besitos porque son mi pequeño regalo favorito.",

"Amo la historia que estamos creando juntos.",

"Amo cada capítulo que hemos vivido.",

"Amo imaginar todos los momentos que aún nos faltan vivir.",

"Amo que seas tú la persona con quien quiero compartirlos.",

"Amo tu forma de hacerme sentir amado.",

"Amo cada parte de ti, incluso las pequeñas cosas.",

"Amo la paz que encuentro cuando pienso en ti.",

"Amo que seas una razón para sonreír.",

"Amo que mi vida sea más bonita desde que estás en ella.",

"Amo cada recuerdo que lleva tu nombre.",

"Amo todo lo que eres.",

"Amo todo lo que haces.",

"Amo todo lo que compartimos.",

"Amo la manera en la que mi corazón te eligió.",

"Amo que seas mi persona especial.",

"Amo que existas.",

"Amo tener la oportunidad de quererte.",

"Amo cada segundo contigo.",

"Amo cada beso, cada abrazo y cada sonrisa.",

"Amo que después de todo sigamos aquí.",

"Amo que seas tú.",

"Amo demasiado la suerte de tenerte en mi vida. ❤️"

];

let currentReason = 0;


/* =====================================
        ELEMENTOS
===================================== */

const reasonBox = document.getElementById("reasonBox");

const reasonButton = document.getElementById("reasonButton");



/* =====================================
        MOSTRAR RAZÓN
===================================== */


function showReason(){

    reasonBox.classList.remove("show");


    setTimeout(()=>{


        const totalReasons = reasonsList.length;

        reasonBox.innerHTML = `

        <div class="reason-card">

            <div class="reason-head">
                <span class="reason-badge">Razón ${currentReason + 1}/${totalReasons}</span>
            </div>

            <p class="reason-text">${reasonsList[currentReason]}</p>

        </div>

        `;


        reasonBox.classList.add("show");


        if(currentReason < reasonsList.length - 1){
            currentReason++;
        } else {
            reasonButton.style.display = "none";
            nextGiftButton.style.display = "block";
        }


    },300);


}

/* =====================================
        CONTROL DE FINAL
===================================== */

const nextGiftButton = document.getElementById("nextGift");


reasonButton.addEventListener("click",()=>{


    if(currentReason < reasonsList.length){


        showReason();


    }


});