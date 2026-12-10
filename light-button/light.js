const box=document.querySelector("#box")
const btn1=document.querySelector("#btn1")
const btn2=document.querySelector("#btn2")

btn1.addEventListener("click",()=>{
    box.style.backgroundColor="Blue"
})

btn2.addEventListener("click",()=>{
    box.style.backgroundColor="Yellow"
})