const foodContainer = document.querySelector("#food-container");
const search = document.querySelector("#search");
const cartItems = document.querySelector("#cart-items");
const total = document.querySelector("#total");
const checkout = document.querySelector("#checkout");

// Food Menu

const foods = [
    {
        id: 1,
        name: "Pizza",
        price: 199,
        image: "🍕"
    },
    {
        id: 2,
        name: "Burger",
        price: 99,
        image: "🍔"
    },
    {
        id: 3,
        name: "French Fries",
        price: 79,
        image: "🍟"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 89,
        image: "🥪"
    },
    {
        id: 5,
        name: "Pasta",
        price: 149,
        image: "🍝"
    },
    {
        id: 6,
        name: "Noodles",
        price: 129,
        image: "🍜"
    },
    {
        id: 7,
        name: "Ice Cream",
        price: 69,
        image: "🍦"
    },
    {
        id: 8,
        name: "Cold Drink",
        price: 49,
        image: "🥤"
    }
];

// Cart Array

let cart = [];

// Display Food Menu

function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    if (foodList.length === 0) {
        foodContainer.innerText = "No food found!";
        return;
    }

    foodList.forEach((food) => {

        const card = document.createElement("div");

        card.classList.add("food-card");

        card.innerHTML = `
            <div class="food-image">${food.image}</div>
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button class="add-btn">Add to Cart 🛒</button>
        `;

        const addBtn = card.querySelector(".add-btn");

        addBtn.addEventListener("click", () => {
            addToCart(food.id);
        });

        foodContainer.appendChild(card);
    });
}

// Add Food to Cart

function addToCart(id) {

    const food = foods.find((item) => item.id === id);

    const existingFood = cart.find((item) => item.id === id);

    if (existingFood) {
        existingFood.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}

// Display Cart

function displayCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;

    if (cart.length === 0) {
        cartItems.innerText = "Your cart is empty!";
    }

    cart.forEach((food) => {

        totalPrice += food.price * food.quantity;

        const item = document.createElement("div");

        item.classList.add("cart-item");

        item.innerHTML = `
            <span>
                ${food.image} ${food.name}
                <br>
                ₹${food.price} × ${food.quantity}
            </span>

            <div>
                <button class="minus-btn">−</button>
                <span>${food.quantity}</span>
                <button class="plus-btn">+</button>
                <button class="remove-btn">❌</button>
            </div>
        `;

        item.querySelector(".minus-btn").addEventListener("click", () => {
            changeQuantity(food.id, -1);
        });

        item.querySelector(".plus-btn").addEventListener("click", () => {
            changeQuantity(food.id, 1);
        });

        item.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(food.id);
        });

        cartItems.appendChild(item);
    });

    total.innerText = totalPrice;
}

// Change Quantity

function changeQuantity(id, amount) {

    const food = cart.find((item) => item.id === id);

    if (!food) return;

    food.quantity += amount;

    if (food.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    displayCart();
}

// Remove Food

function removeFromCart(id) {

    cart = cart.filter((item) => item.id !== id);

    displayCart();
}

// Search Food

search.addEventListener("input", () => {

    const searchValue = search.value.toLowerCase();

    const filteredFoods = foods.filter((food) => {
        return food.name.toLowerCase().includes(searchValue);
    });

    displayFoods(filteredFoods);
});

// Place Order

checkout.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderTotal = cart.reduce((sum, food) => {
        return sum + food.price * food.quantity;
    }, 0);

    alert(
        "🎉 Order Placed Successfully!\n" +
        "Total Amount: ₹" + orderTotal +
        "\nThank you for ordering from FoodieHub ❤️"
    );

    cart = [];

    displayCart();
});

// Load Menu and Cart

displayFoods(foods);
displayCart();