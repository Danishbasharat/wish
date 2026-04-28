const message = `Dear Bahijan ❤️

You are not just my elder brother,
you are my guide, my strength, and my biggest support.

On this special day, I pray that Allah blesses you
with happiness, success, and a long beautiful life. 🎂✨

You mean everything to me.

— Your loving brother ❤️`;

let i = 0;

function startExperience() {
    document.getElementById("music").play();

    document.getElementById("messageSection").classList.remove("hidden");
    document.getElementById("gallerySection").classList.remove("hidden");

    typeEffect();
    startCelebration();
}

function typeEffect() {
    if (i < message.length) {
        document.getElementById("typing").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeEffect, 40);
    }
}

/* 🎊 MAIN CELEBRATION */
function startCelebration() {
    createConfetti();
    createHearts();
    createBalloons();
    createCakes();
}

/* 🎉 CONFETTI RAIN */
function createConfetti() {
    setInterval(() => {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.background = `hsl(${Math.random()*360},100%,50%)`;
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }, 80);
}

/* ❤️ HEARTS */
function createHearts() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random()*20) + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}

/* 🎈 BALLOONS */
function createBalloons() {
    setInterval(() => {
        let balloon = document.createElement("div");
        balloon.innerHTML = "🎈";
        balloon.className = "balloon";
        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.fontSize = (20 + Math.random()*30) + "px";
        document.body.appendChild(balloon);

        setTimeout(() => balloon.remove(), 6000);
    }, 700);
}

/* 🎂 CAKES */
function createCakes() {
    setInterval(() => {
        let cake = document.createElement("div");
        cake.innerHTML = "🎂";
        cake.className = "cake";
        cake.style.left = Math.random() * 100 + "vw";
        cake.style.fontSize = (20 + Math.random()*25) + "px";
        document.body.appendChild(cake);

        setTimeout(() => cake.remove(), 6000);
    }, 1200);
}

/* 🎉 PARTY POPPER (CLICK ANYWHERE) */
document.addEventListener("click", (e) => {
    for (let i = 0; i < 20; i++) {
        let pop = document.createElement("div");
        pop.className = "popper";
        pop.style.left = e.clientX + "px";
        pop.style.top = e.clientY + "px";
        pop.style.background = `hsl(${Math.random()*360},100%,50%)`;
        document.body.appendChild(pop);

        setTimeout(() => pop.remove(), 1000);
    }
});