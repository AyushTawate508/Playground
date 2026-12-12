let cart=[]

function addToCart(name, price) {
    cart.push({name, price })
    displayCart()
}
function displayCart() {
    let cartDiv = document.getElementById("cart")
    cartDiv.innerHTML = "<h3>Cart Items</h3>"

    if (cart.length===0){
    cartDiv.innerHTML = "<p>Cart is empty</p>"
    return
    }

    cart.forEach(item=>{
        let div = document.createElement("div")
        div.className = "cart-item"
        div.innerHTML = `<span>${item.name}</span><span>₹${item.price}</span>`
        cartDiv.appendChild(div)
    })
}