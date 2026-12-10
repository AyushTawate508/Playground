const num1=document.querySelector("#num1")
const num2=document.querySelector("#num2")
const add=document.querySelector("#add")
const sub=document.querySelector("#sub")
const mult=document.querySelector("#mult")
const div=document.querySelector("#div")
const result=document.querySelector("#result")

add.addEventListener("click",()=>{
    let res =Number(num1.value)+Number(num2.value)
    result.innerText = `Addition of number is ${res}`
})

sub.addEventListener("click",()=>{
    let res =Number(num1.value)-Number(num2.value)
    result.innerText = `Subtraction of number is ${res}`
})

mult.addEventListener("click",()=>{
    let res =Number(num1.value)*Number(num2.value)
    result.innerText = `Multiplication of number is ${res}`
})

div.addEventListener("click",()=>{
    let res =Number(num1.value)/Number(num2.value)
    result.innerText = `Division of number is ${res}`
})