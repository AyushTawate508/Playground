const result=document.querySelector("#result")
const roll=document.querySelector("#roll")

roll.addEventListener("click",()=>{
    const randomNumber = Math.floor(Math.random() * 6) + 1
    result.innerText = `You rolled: ${randomNumber}`
})

