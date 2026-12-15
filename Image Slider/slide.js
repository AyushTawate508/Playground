const slide = document.querySelector("#slide");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

const images = [
    "laptop.png",
    "phone.png",
    "earbuds.png",
    "watch.png"
];

let index = 0;

next.addEventListener("click", () => {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];
});

prev.addEventListener("click", () => {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    slide.src = images[index];
});