const mainImage = document.getElementById("mainImage");
const count = document.getElementById("count");
const leftBut = document.getElementById("leftBut");
const rightBut = document.getElementById("rightBut");
const selectBut = document.getElementById("selectBut");
const startBut = document.getElementById("startBut");

let currentIndex = 0;

function init() {
    count.innerText = `${currentIndex + 1} / ${CONFIG.avatar.length}`;
    mainImage.src = CONFIG.avatar[currentIndex];
}

function prev() {
    if (currentIndex === 0) return;
    currentIndex--;
    init();
}

function selectHero(){
    startBut.style.display = `flex`;
    selectBut.style.display = `none`;
    saveIndex();

}

function buttonReset(){
    startBut.style.display = `none`;
    selectBut.style.display = `flex`;

}

function saveIndex() {
    localStorage.setItem('indexImage', currentIndex);
    console.log('Index saved:', currentIndex);
}

function loadIndex() {
    const saved = localStorage.getItem("indexImage");
    if (saved === null) return;
    let idx = parseInt(saved, 10);
    if (isNaN(idx) || idx < 0) idx = 0;
    if (idx >= CONFIG.avatar.length) idx = CONFIG.avatar.length - 1;
    currentIndex = idx;
    init();
}

function next() {
    if (currentIndex >= CONFIG.avatar.length - 1) return;
    currentIndex++;
    init();
}

function activateCanvas(){
    gameCanvas.style.display = `flex`

}

leftBut.addEventListener('click', prev);
rightBut.addEventListener('click', next);
selectBut.addEventListener('click', selectHero);
startBut.addEventListener('click', activateCanvas);

loadIndex();
init();