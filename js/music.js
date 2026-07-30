/* =====================================
        CONTROLES DE MÚSICA SIMPLES
===================================== */

const audioEl = document.getElementById('music');

if(audioEl){
    const declaredSource = audioEl.querySelector('source')?.getAttribute('src') || '';
    if(declaredSource){
        audioEl.src = declaredSource;
        audioEl.load();
    }
}
