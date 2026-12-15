const amount = document.querySelector("#amount")
const fromCurrency= document.querySelector("#fromCurrency")
const toCurrency= document.querySelector("#toCurrency")
const btn= document.querySelector("#btn")
const result= document.querySelector("#result")

let currencies = {    
    USD: 1,
    INR: 83.50,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 157.50,
    CAD: 1.36,
    AUD: 1.53,
    CHF: 0.90
}

for (let currency in currencies) {
    fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`
    toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`
}

fromCurrency.value = "USD"
toCurrency.value = "INR"

btn.addEventListener("click", () => {

    let amt = Number(amount.value)

    if (amt <= 0 || amount.value === "") {
    result.innerText = "Please enter a valid amount"
    return
    }

    let from = fromCurrency.value

    let to = toCurrency.value

    let convertedAmount =
        (amt / currencies[from]) * currencies[to]

    result.innerText =
        `${amt} ${from} = ${convertedAmount.toFixed(2)} ${to}`

})