let cart = [];

function addToCart(name, price) {
    let item = cart.find(drink => drink.name === name);
    if (item) {
        item.quantity++;
    } else {
        cart.push({name: name, price: price, quantity: 1});
    }
    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span><span>${item.price} EGP</span>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">X</button>
            </div>`;
    });
    document.getElementById("total").innerHTML = total;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        let total = 0;
        cart.forEach(item => total += item.price * item.quantity);
        alert("Thank you for your order!\nTotal: " + total + " EGP");
        cart = [];
        displayCart();
    }
}