window.addEventListener("DOMContentLoaded", () => {

    const firstmessage = document.getElementById("firstmessage");
    const secondmessage = document.getElementById("secondmessage");
    const journeyBtn = document.getElementById("journeyBtn");
    const storySection = document.getElementById("story");



        firstmessage.style.opacity = "1";

        setTimeout(() => {
            firstmessage.style.display = "none";
            secondmessage.style.display = "block";

            setTimeout(() => {
                secondmessage.style.opacity = "1";
            }, 100);

        }, 2500);
  
        journeyBtn.addEventListener("click", () => {
            storySection.style.display="flex";
            storySection.scrollIntoView({
                behavior: "smooth"
            });

        });
        
});
       