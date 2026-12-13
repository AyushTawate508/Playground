const text = document.querySelector("#text");
const count = document.querySelector("#count");
const remaining = document.querySelector("#remaining");

text.addEventListener("input", () => {
    
    let totalCharacters = text.value.length;

    count.innerText = totalCharacters;
    remaining.innerText = 200 - totalCharacters;

});