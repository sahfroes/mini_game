const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const nuvem = document.getElementById("nuvem");
const scoreDisplay = document.getElementById("score");
let score = 0;

// Função para pular
function jump() {
    if (dino.classList != "animate-jump") {
        dino.classList.add("animate-jump");
        setTimeout(() => {
            dino.classList.remove("animate-jump");
        }, 500);
    }
}

// Escuta a tecla de espaço ou clique para pular
document.addEventListener("keydown", (event) => {
    if (event.code === "Space") jump();
});

// Loop principal para checar colisão
let checkDead = setInterval(() => {
    let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
    let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));
    let nuvemLeft = parseInt(window.getComputedStyle(nuvem).getPropertyValue("left"));

    // Lógica de colisão (ajuste os números conforme o tamanho das suas imagens)
    if (cactusLeft < 90 && cactusLeft > 50 && dinoTop >= 150) {
        cactus.style.animation = "none";
        cactus.style.display = "none";
        alert("Game Over! Score: " + Math.floor(score));
        location.reload(); // Reinicia o jogo
    } else {
        score += 0.01;
        scoreDisplay.innerHTML = `Score: ${Math.floor(score)}`;
    }
}, 10);