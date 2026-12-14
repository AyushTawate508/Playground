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
}function placeOrder() {

    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let confirmOrder = confirm("Do you want to place this order?");

    if (confirmOrder) {
        let orderDetails = "Hello, my order is booked:\n\n";

        cart.forEach(item => {
            orderDetails += "- " + item.name + " (₹" + item.price + ")\n";
        });

        sendToWhatsApp(orderDetails);
        cart = [];
        displayCart();
    }
}
function sendToWhatsApp(message) {
    let phoneNumber = "917447237827"; // WhatsApp number
    let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}