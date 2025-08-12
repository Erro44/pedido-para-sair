let score = 0;
const scoreEl = document.getElementById("score");
const heartsContainer = document.getElementById("hearts-container");
const game = document.getElementById("game");
const question = document.getElementById("question");
const final = document.getElementById("final");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// 📌 Número do WhatsApp
const whatsappNumber = "5521982259974"; 
const whatsappMessage = "Oi! Aceitei seu convite 😍💖"; 

// Criar corações aleatórios
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 90 + "%";

    heart.addEventListener("click", () => {
        score++;
        scoreEl.textContent = score;
        heart.remove();

        if (score >= 10) {
            game.classList.add("hidden");
            question.classList.remove("hidden");
        }
    });

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Criar corações continuamente
setInterval(createHeart, 800);

// Botão "Não" fugindo
noBtn.addEventListener("mouseover", () => {
    noBtn.style.top = Math.random() * 200 + "px";
    noBtn.style.left = Math.random() * 200 + "px";
    noBtn.style.position = "absolute";
});

// Botão "Sim"
yesBtn.addEventListener("click", () => {
    question.classList.add("hidden");
    final.classList.remove("hidden");

    // Espera 2 segundos para mostrar a mensagem final e abrir o WhatsApp
    setTimeout(() => {
        window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    }, 2000);
});
/* Seu código original aqui */

// ------------------------------
// Incrementos extras
// ------------------------------
let bestTime = localStorage.getItem("bestTime") || null;
if (bestTime) {
    document.getElementById("best-time").textContent = bestTime;
}

// Sons
const heartbeat = document.getElementById("heartbeat-sound");
const clickSound = document.getElementById("click-sound");
const noSound = document.getElementById("no-sound");

// Contagem regressiva inicial
function startCountdown(callback) {
    const countdown = document.getElementById("countdown");
    let num = 3;
    countdown.classList.remove("hidden");
    countdown.textContent = num;
    const interval = setInterval(() => {
        num--;
        countdown.textContent = num > 0 ? num : "❤️";
        if (num < 0) {
            clearInterval(interval);
            countdown.classList.add("hidden");
            callback();
        }
    }, 1000);
}

// Partículas
function spawnParticles(x, y) {
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.textContent = "✨";
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

// Corações especiais
function spawnGoldenHeart() {
    const heart = document.createElement("div");
    heart.classList.add("golden");
    heart.textContent = "💛";
    heart.style.position = "absolute";
    heart.style.left = `${Math.random() * window.innerWidth}px`;
    heart.style.top = `${Math.random() * window.innerHeight}px`;
    heart.onclick = () => {
        score += 3;
        spawnParticles(event.clientX, event.clientY);
        clickSound.play();
        heart.remove();
    };
    document.getElementById("game-container").appendChild(heart);
}

// Modo turbo
function enableTurbo() {
    clearInterval(heartInterval);
    heartInterval = setInterval(spawnHeart, 400);
}

// Easter egg botão "Não"
let noClicks = 0;
document.getElementById("no-btn")?.addEventListener("click", () => {
    noClicks++;
    noSound.play();
    if (noClicks > 5) {
        alert("Você realmente não quer dizer NÃO, né? 😏");
    }
});

// Final com transição + WhatsApp
function endGameAndRedirect() {
    document.body.classList.add("fade-out");
    setTimeout(() => {
        window.location.href = "https://wa.me/5521982259974?text=Sim%20quero%20sair%20com%20você!%20❤️";
    }, 1000);
}

// Integração com jogo original
startCountdown(() => {
    heartbeat.play();
    // Aqui você inicia seu jogo original
});
