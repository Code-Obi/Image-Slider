"use strict"
let leftBtn = document.querySelector(".left");
let slider = document.querySelector(".slide");
let rightBtn = document.querySelector(".right");
let img = document.querySelectorAll(".card img");
let len = img.length;
let slideNum = 1;
let nextSlide = () => {
    slider.style.transform = `translateX(-${slideNum * 600}px)`;
    slideNum++;
}
let firstSlide = () => {
    slider.style.transform = `translateX(0px)`;
    slideNum=1;
}
let prevSlide = () => {
    slider.style.transform = `translateX(-${(slideNum - 2) * 600}px)`;
    slideNum--;
}
let lastSlide = () => {
    slider.style.transform = `translateX(-${(len - 1) * 600}px)`;
    slideNum = len;
}
leftBtn.addEventListener("click", () => {
    slideNum > 1 ? prevSlide() : lastSlide();
})
rightBtn.addEventListener("click", () => {
    slideNum < len ? nextSlide() : firstSlide();
})