window.addEventListener("DOMContentLoaded", () => {
const cards = document.querySelectorAll(".reason-card");
        cards.forEach(card=>{
            card.addEventListener("click",()=>{
            card.classList.toggle("flipped");
        });
    });
    });