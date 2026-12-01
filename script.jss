
// Love surprise message
function showSurprise() {
    document.getElementById("surprise").innerHTML =
    "Dear Pattu ❤️ You are my favourite person! " +
    "Thank you for all our beautiful memories. " +
    "Lots of love, Pranesh! 💗";
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.className = "floating-heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = "4s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 1000);
