window.addEventListener("DOMContentLoaded", () => {

    console.log(document.querySelectorAll(".achievement-card"));

    const intro = document.getElementById("introscreen");
    const main = document.getElementById("maincontent");
    const cards = document.querySelectorAll(".achievement-card");

    setTimeout(() => {

        intro.style.display = "none";

        main.classList.add("show");

        cards.forEach((card, index) => {

            setTimeout(() => {

                card.classList.add("show");

            }, index * 250);

        });

    }, 1000);

    cards.forEach(card => {

        card.addEventListener("click", () => {

            card.classList.toggle("flipped");

        });

    });

});

