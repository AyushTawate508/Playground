const input=document.querySelector("#age")
const check=document.querySelector('#check')
const result = document.querySelector("#result")

check.addEventListener("click",()=>{
    const age = Number(input.value)

    if (age === "") {
    result.textContent = "Please enter your age";
    }else if (age>=18){
    result.textContent = "You are eligible to vote"
    }else{
    result.textContent = "You are not eligible to vote"
    }
})