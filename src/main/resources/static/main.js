function addEffect(className, text, lifetime, styles) {
    const el = document.createElement("span");
    el.className = className;
    el.textContent = text;
    Object.assign(el.style, styles);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), lifetime);
}

const pick = list => list[Math.floor(Math.random() * list.length)];

function createSparkles() {
    for (let i = 0; i < 40; i++) {
        addEffect("sparkle", pick(["✨", "⭐", "✦", "🌟"]), 2500, {
            left: Math.random() * 100 + "vw",
            top: Math.random() * 100 + "vh"
        });
    }
}

// falling snow
setInterval(() => addEffect("snowflake", pick(["❄", "❅", "❆"]), 9000, {
    left: Math.random() * 100 + "vw",
    fontSize: 10 + Math.random() * 18 + "px",
    animationDuration: 4 + Math.random() * 5 + "s"
}), 350);

// tap a photo to straighten it
document.querySelectorAll(".memory").forEach(photo => {
    photo.addEventListener("click", () => photo.classList.toggle("memory-selected"));
});

// love notes
const notes = [
    "You are my favourite part of every day.",
    "Distance cannot change how much I love you.",
    "You make my world a little brighter.",
    "I wish I could hold you close this Christmas.",
    "You are one of the best things life has given me.",
    "No distance is ever too far for my heart.",
    "I would choose you in every lifetime."
];
let next = 0;

document.getElementById("love-button")?.addEventListener("click", () => {
    const box = document.getElementById("love-message");
    box.textContent = notes[next++ % notes.length];
    box.classList.add("message-visible");
    createSparkles();
});

// sparkle when the page opens and when the letter opens
createSparkles();
document.querySelector(".love-note")?.addEventListener("toggle", event => {
    if (event.target.open) createSparkles();
});
