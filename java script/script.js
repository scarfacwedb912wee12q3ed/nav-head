const navicon = document.querySelector(".nav-icon");
const closeicon = document.querySelector(".close-icon");
const aside = document.querySelector("aside");
const overlay = document.querySelector(".overlay");

navicon.addEventListener("click", function () {
    aside.style.right = "0";
    overlay.style.display = "block";
});
closeicon.addEventListener("click", function (){
    aside.style.right = "-280px"
    overlay.style.display = "none";
});
overlay.addEventListener("click", function (){
    aside.style.right = "-280px"
    overlay.style.display = "none";
});
