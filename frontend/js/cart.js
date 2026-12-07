
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(productId, quantity = 1) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        alert("Product not found!");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please select a valid quantity!");
        return;
    }

    const existingProduct = cart.find(item => item.id === productId);

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    if (currentQuantity + quantity > product.stock) {
        alert("Only " + product.stock + " items are available!");
        return;
    }

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartCount();

    showCartNotification(product.name + " added to cart!");
}

// Update navbar cart count
function updateCartCount() {

    const countElement = document.getElementById("cart-count");

    if (countElement) {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        countElement.textContent = totalItems;
    }
}

// Homepage buttons
document.querySelectorAll(".add-cart-btn[data-id]").forEach(button => {

    button.addEventListener("click", function () {

        const productId = Number(this.dataset.id);

        addToCart(productId, 1);

    });

});

// Product details button
const detailButton = document.getElementById("detail-add-cart");

if (detailButton) {

    detailButton.addEventListener("click", function () {

        const productId = Number(
            new URLSearchParams(window.location.search).get("id")
        );

        const quantity = Number(
            document.getElementById("quantity").value
        );

        addToCart(productId, quantity);

    });

}


// Modern cart notification
function showCartNotification(message) {

    let notification = document.getElementById("cart-notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.id = "cart-notification";
        document.body.appendChild(notification);
    }

    notification.textContent = "✓ " + message;
    notification.classList.add("show");

    clearTimeout(window.cartNotificationTimer);

    window.cartNotificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2500);
}


updateCartCount();
