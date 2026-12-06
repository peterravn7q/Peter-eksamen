"use strict";

const slider = document.querySelector(".slider");
const images = document.querySelectorAll(".slider img");

let currentImage = 0;

function changeImage() {
  currentImage++;

  if (currentImage >= images.length) {
    currentImage = 0;
  }

  slider.style.transform = `translateX(-${currentImage * 100}%)`;
}

setInterval(changeImage, 3000);
