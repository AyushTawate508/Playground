let choices = ["Stone", "Paper", "Scissors"]
let stone = document.querySelector("#Stone")
let paper = document.querySelector("#paper")
let scissors = document.querySelector("#scissors")
let result = document.querySelector("#result")

stone.addEventListener("click", () => {
    let userChoice = "Stone"

    let computerChoice = choices[Math.floor(Math.random() * 3)]

    if (userChoice === computerChoice) {
        result.innerText = "Draw! Both chose Stone"
    }
    else if (computerChoice === "scissors") {
        result.innerText = "You Win! Stone beats Scissors"
    }
    else {
        result.innerText = "You Lose! Paper beats Stone"
    }
})

paper.addEventListener("click", () => {
    let userChoice = "Paper"

    let computerChoice = choices[Math.floor(Math.random() * 3)]

    if (userChoice === computerChoice) {
        result.innerText = "Draw! Both chose Paper"
    }
    else if (computerChoice === "Stone") {
        result.innerText = "You Win! Paper beats Stone"
    }
    else {
        result.innerText = "You Lose! Scissors beats Paper"
    }
})

scissors.addEventListener("click", () => {
    let userChoice = "Scissors"

    let computerChoice = choices[Math.floor(Math.random() * 3)]

    if (userChoice === computerChoice) {
        result.innerText = "Draw! Both chose Scissors"
    }
    else if (computerChoice === "Paper") {
        result.innerText = "You Win! Scissors beats Paper"
    }
    else {
        result.innerText = "You Lose! Stone beats Scissors"
    }
})