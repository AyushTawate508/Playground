const input=document.querySelector("#name")
const btn=document.querySelector("#btn")
const result=document.querySelector("#result")

btn.addEventListener("click",()=>{
    result.innerText=`Welcome ${input.value}`
})