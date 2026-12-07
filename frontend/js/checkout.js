
const checkoutCart = JSON.parse(localStorage.getItem("cart")) || [];

// Format price
function formatCheckoutPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// Display order summary
function displayCheckoutSummary() {
    const container = document.getElementById("checkout-items");
    const totalElement = document.getElementById("checkout-total");
    const placeOrderButton = document.getElementById("place-order-btn");

    if (checkoutCart.length === 0) {
        container.innerHTML = "<p>Your cart is empty!</p>";
        totalElement.textContent = "₹0";
        placeOrderButton.disabled = true;
        return;
    }

    let total = 0;

    container.innerHTML = checkoutCart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="checkout-product">
                <img src="${item.image}" alt="${item.name}">

                <div class="checkout-product-info">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity}</p>
                    <strong>${formatCheckoutPrice(item.price)}</strong>
                </div>

                <div class="checkout-product-total">
                    ${formatCheckoutPrice(itemTotal)}
                </div>
            </div>
        `;
    }).join("");

    totalElement.textContent = formatCheckoutPrice(total);
}

// Place order using backend API
document.getElementById("checkout-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const placeOrderButton = document.getElementById("place-order-btn");

    if (checkoutCart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Check login
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login before placing an order.");
        window.location.href = "login.html";
        return;
    }

    const customer = {
        name: document.getElementById("customer-name").value.trim(),
        email: document.getElementById("customer-email").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        pincode: document.getElementById("pincode").value.trim()
    };

    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!selectedPayment) {
        alert("Please select a payment method.");
        return;
    }

    const orderData = {
        customer: customer,

        items: checkoutCart.map(item => ({
            productId: item.id ?? item.productId,
            quantity: item.quantity
        })),

        paymentMethod: selectedPayment.value
    };

    try {
        placeOrderButton.disabled = true;
        placeOrderButton.textContent = "Placing Order...";

        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to place order.");
        }

        // Save successful order
        localStorage.setItem("lastOrder", JSON.stringify(data.order));

        // Clear cart after successful order
        localStorage.removeItem("cart");

        alert("Order placed successfully!");

        window.location.href = "index.html";

    } catch (error) {
        console.error("Order Error:", error);

        alert(error.message || "Something went wrong. Please try again.");

        placeOrderButton.disabled = false;
        placeOrderButton.textContent = "Place Order →";
    }
});

// Initial display
displayCheckoutSummary();
