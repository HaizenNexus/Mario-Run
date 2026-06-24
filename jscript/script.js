const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const restartBtn = document.getElementById('restart-btn');

// --- INTEGRATION: Elementos do Placar ---
const scoreText = document.getElementById('score-text');
const hiScoreText = document.getElementById('hi-score-text');

let score = 0;
let hiScore = localStorage.getItem('marioHiScore') || 0;

// Inicializa o texto do Recorde na tela
if (hiScoreText) hiScoreText.innerText = `HI ${formatScore(hiScore)}`;

// Função para formatar o score com 5 dígitos (ex: 00015)
function formatScore(number) {
    return String(Math.floor(number)).padStart(5, '0');
}
// ----------------------------------------

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {
    console.log('loop');

    const pipePosition = pipe.offsetLeft; 
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    console.log(marioPosition);

    // --- INTEGRATION: Atualiza o Score enquanto o jogo roda ---
    score += 0.5; // Ajuste esse valor para o score subir mais rápido ou mais devagar
    if (scoreText) scoreText.innerText = formatScore(score);

    // Atualiza o Hi-Score em tempo real se você bater o recorde
    if (score > hiScore) {
        hiScore = score;
        if (hiScoreText) hiScoreText.innerText = `HI ${formatScore(hiScore)}`;
    }
    // ---------------------------------------------------------

    // Sua lógica de colisão original
    if (pipePosition < 120 && pipePosition > 0 && marioPosition < 80) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`; // Dica: mudei para bottom para ele travar no ar na altura certa

        restartBtn.style.display = 'block';

        mario.src = 'assets/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        // --- INTEGRATION: Salva o Recorde definitivo no navegador ao morrer ---
        localStorage.setItem('marioHiScore', Math.floor(hiScore));
        // ---------------------------------------------------------------------

        clearInterval(loop);
    }

}, 10);

document.addEventListener('keydown', jump); 

// Recarrega a página ao clicar no botão
restartBtn.addEventListener('click', () => {
    location.reload();
});