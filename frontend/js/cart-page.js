// Get cart from localStorage
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

// Format price in Indian currency
function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// Display cart products
function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty!</h2>
                <p>Add some products to your shopping cart.</p>
                <a href="index.html">Start Shopping</a>
            </div>
        `;

        updateSummary();
        updateCartCount();
        return;
    }

    cartItems.forEach(item => {

        const productTotal = item.price * item.quantity;

        const cartProduct = document.createElement("div");

        cartProduct.className = "cart-item";

        cartProduct.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">

                    <button class="quantity-btn decrease-btn">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button class="quantity-btn increase-btn">
                        +
                    </button>

                </div>

                <button class="remove-btn">
                    Remove
                </button>
            </div>

            <strong class="item-total">
                ${formatPrice(productTotal)}
            </strong>
        `;

        // Decrease quantity
        cartProduct.querySelector(".decrease-btn")
            .addEventListener("click", function () {

                if (item.quantity > 1) {
                    item.quantity--;
                }

                saveCartItems();
            });

        // Increase quantity
        cartProduct.querySelector(".increase-btn")
            .addEventListener("click", function () {

                const product = products.find(p => p.id === item.id);

                if (product && item.quantity < product.stock) {
                    item.quantity++;
                } else {
                    alert("Maximum available stock reached!");
                }

                saveCartItems();
            });

        // Remove product
        cartProduct.querySelector(".remove-btn")
            .addEventListener("click", function () {

                cartItems = cartItems.filter(
                    product => product.id !== item.id
                );

                saveCartItems();
            });

        cartContainer.appendChild(cartProduct);

    });

    updateSummary();
    updateCartCount();
}

// Save cart and refresh display
function saveCartItems() {

    localStorage.setItem("cart", JSON.stringify(cartItems));

    displayCart();
}

// Calculate subtotal and total
function updateSummary() {

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    document.getElementById("cart-subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("cart-total").textContent =
        formatPrice(subtotal);
}

// Checkout button (we will build actual order processing later)
document.getElementById("checkout-btn")
    .addEventListener("click", function () {

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

       window.location.href = "checkout.html";

    });

// Initial display
displayCart();