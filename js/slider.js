const heroImage =
document.querySelector(".hero-img");

const heroImages = [

    "images/banner/shoe-main.png",
    "images/banner/white-shoe.png"

];

let current = 0;

setInterval(() => {

    current++;

    if(current >= heroImages.length){
        current = 0;
    }

    heroImage.src = heroImages[current];

}, 3000);