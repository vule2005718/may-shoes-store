window.addEventListener("scroll", function(){

    const navbar =
    document.querySelector(".navbar");

    navbar.classList.toggle(
        "sticky",
        window.scrollY > 50
    );

});

/* FADE UP ANIMATION */

const fadeElements =
document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {

    fadeElements.forEach(element => {

        const position =
        element.getBoundingClientRect().top;

        const screenHeight =
        window.innerHeight;

        if(position < screenHeight - 100){

            element.classList.add("show");

        }

    });

});