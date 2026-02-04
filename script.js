const sunetBomba = new Audio('door-bell.mp3'); 
const muzicaLift = new Audio('lift.mp3'); 
const maneaFinal = new Audio('te-iubesc.m4a'); 

const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");
const letterWindow = document.querySelector(".letter-window");

let explozieDeclansata = false;

// 1. FUNCȚIE INIMI
function creeazaInimi() {
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
        }, i * 150);
    }
}

// 2. LOGICĂ EXPLOZIE
sunetBomba.addEventListener("timeupdate", () => {
    if (sunetBomba.currentTime >= 9 && !explozieDeclansata && maneaFinal.paused) {
        explozieDeclansata = true;
        declanseazaDezastrul();
    }
});

function declanseazaDezastrul() {
    document.body.classList.add("shake-effect");
    setTimeout(() => {
        const flash = document.createElement('div');
        flash.className = "explosion-flash";
        document.body.appendChild(flash);

        const crack = document.createElement('div');
        crack.className = "cracked-screen";
        document.body.appendChild(crack);

        muzicaLift.pause();
        const gameOver = document.createElement('div');
        gameOver.id = "game-over-layer";
        gameOver.innerHTML = `
            <h1 style="font-size: 2rem;">💥 BOOM! 💥</h1>
            <p>Ai stat prea mult pe gânduri...</p>
            <button id="retry-btn" style="margin-top:20px; padding:12px 25px; background:red; color:white; border:none; border-radius:5px; font-weight:bold;">M-am răzgândit</button>
        `;
        document.body.appendChild(gameOver);

        setTimeout(() => flash.remove(), 500);
        document.body.classList.remove("shake-effect");

        document.getElementById("retry-btn").addEventListener("click", () => {
            gameOver.remove();
            crack.remove();
            explozieDeclansata = false;
            sunetBomba.currentTime = 0;
            sunetBomba.play();
            muzicaLift.play();
        });
    }, 500);
}

// 3. DESCHIDERE PLIC
envelope.addEventListener("click", () => {
    sunetBomba.play().catch(() => console.log("Audio blockat de browser"));
    setTimeout(() => {
        if (maneaFinal.paused && !explozieDeclansata) {
            muzicaLift.loop = true;
            muzicaLift.play();
        }
    }, 2000); 
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => { letterWindow.classList.add("open"); }, 50);
});

// 4. FUGA BUTONULUI (Mouse & Touch)
const fugiButon = (e) => {
    if (e.type === 'touchstart') e.preventDefault();
    const x = Math.random() * (window.innerWidth - 100) - (window.innerWidth / 2 - 50);
    const y = Math.random() * (window.innerHeight - 100) - (window.innerHeight / 2 - 50);
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
};

noBtn.addEventListener("mouseover", fugiButon);
noBtn.addEventListener("touchstart", fugiButon);

// 5. BUTON DA
yesBtn.addEventListener("click", () => {
    if (explozieDeclansata) return;
    explozieDeclansata = true; 
    creeazaInimi();
    sunetBomba.pause();
    muzicaLift.pause();
    maneaFinal.play();
    
    letterWindow.classList.add("final", "pulse-animation");
    document.getElementById("letter-title").textContent = "Te iubeeesc! ❤️";
    document.getElementById("letter-cat").src = "cat_dance.gif"; 
    document.getElementById("letter-buttons").style.display = "none";
    document.getElementById("final-text").style.display = "block";
});