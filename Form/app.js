let greet= document.querySelector("#greet")
let btn= document.querySelector("#btn")
let rst= document.querySelector("#rst")
const input=document.querySelector("#username")
const button= document.querySelector("#button")

btn.addEventListener("click", ()=>{
    greet.innerText = "hello ayush"
    greet.style.backgroundColor="Red"
    greet.style.color="White"
})

rst.addEventListener("click", ()=>{
    greet.innerText="Hello guest"
})

button.addEventListener("click",()=>{
    let username = input.value.trim();

    if (username === "") {
        greet.innerText = "Please enter your name!";
    }else{
        greet.innerText = `Hello ${username}, Welcome to JavaScript`
}})


