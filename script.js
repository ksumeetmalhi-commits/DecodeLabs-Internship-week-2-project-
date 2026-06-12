const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
card.style.opacity = "0";
card.style.transform = "translateY(50px)";
card.style.transition = "0.8s";
});

window.addEventListener("scroll", () => {

cards.forEach(card => {

const position = card.getBoundingClientRect().top;

if(position < window.innerHeight - 100){

card.style.opacity = "1";
card.style.transform = "translateY(0px)";

}

});

});