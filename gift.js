const darkscene = document.getElementById("darkScene");
const brightscene = document.getElementById("brightScene");

const giftsection = document.getElementById("giftSection");
const envelopesection = document.getElementById("envelopeSection");
const lettersection = document.getElementById("letterSection");

const darktext = document.getElementById("darkText");
const brightTitle = document.getElementById("brightTitle");

const giftbox = document.getElementById("giftBox");
const envelope = document.getElementById("envelope");

const letterText = document.getElementById("letterText");

const giftSound = document.getElementById("giftSound");
console.log("giftSound =", giftSound);







/* ⌨️ TYPEWRITER */
function typeWriter(text, el, speed = 45, cb) {
    let i = 0;
    el.innerHTML = "";

    function typing() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else if (cb) cb();
    }

    typing();
}

/* 🌧️ FLOW */
giftsection.style.display = "none";
envelopesection.style.display = "none";
lettersection.style.display = "none";

darkscene.classList.add("active");

/* DARK → BRIGHT */
setTimeout(() => {
    darkscene.style.display = "none";
    brightscene.classList.add("active");
}, 5000);

/* BRIGHT → GIFT */

setTimeout(() => {

    brightscene.classList.add("fade-out");

    setTimeout(() => {
        brightscene.style.display = "none";

        giftsection.style.display = "flex";

        setTimeout(() => {
            giftsection.classList.add("show");
        }, 50);

    }, 1500);

}, 9000);
/* 🎁 GIFT CLICK */
giftbox.addEventListener("click", () => {

    giftSound.currentTime = 0;
    giftSound.play();

    giftsection.style.display = "none";
    envelopesection.style.display = "flex";

    confetti();
});


/* 💌 ENVELOPE CLICK */
envelope.addEventListener("click", () => {
    envelopesection.style.display = "none";
    lettersection.style.display = "flex";

   typeWriter(
`Thank you for every laugh,
every memory,
every secret,
and every moment we've shared together.

Life is simply better with you in it.

I'm so grateful that I got the chance to know you and create all these memories with you.

Happy birthday,
يا احلى و اجمل جوجو في الدنيا 💕`,
letterText,
60
);
});


function confetti() {
    for (let i = 0; i < 80; i++) {
        const c = document.createElement("div");
        c.classList.add("confetti");

        c.style.left = Math.random() * 100 + "vw";
        c.style.background = ["#ff4d6d","#ffd166","#06d6a0","#4dabf7"][Math.floor(Math.random()*4)];

        c.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(c);

        setTimeout(() => c.remove(), 4000);
    }
}