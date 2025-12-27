let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push({ item, price });
    total += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalAmount = document.getElementById("total");

    cartItems.innerHTML = "";

    cart.forEach((product) => {
        const li = document.createElement("li");
        li.textContent = `${product.item} - ₹${product.price}`;
        cartItems.appendChild(li);
    });

    totalAmount.textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("🎉 Order placed successfully!");
    cart = [];
    total = 0;
    updateCart();
}
