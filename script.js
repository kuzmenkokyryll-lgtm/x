function toggleTheme(){

document.body.classList.toggle("light");

const btn =
document.querySelector(".theme-btn");

if(document.body.classList.contains("light")){
btn.innerHTML="☀️";
}else{
btn.innerHTML="🌙";
}

}

const slides = [
"city1.jpg",
"city2.jpg",
"city3.jpg"
];

let currentSlide = 0;

function nextSlide(){

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

document.getElementById("slide").src =
slides[currentSlide];

}

function prevSlide(){

currentSlide--;

if(currentSlide < 0){
currentSlide = slides.length - 1;
}

document.getElementById("slide").src =
slides[currentSlide];

}