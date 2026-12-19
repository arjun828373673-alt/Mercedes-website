const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide(){
    slides[currentSlides].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("achive");
}

setInterval(changeSlide, 4000);