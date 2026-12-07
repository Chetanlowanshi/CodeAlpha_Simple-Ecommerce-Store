
const ordersList = document.getElementById("orders-list");

async function loadMyOrders() {
    const token = localStorage.getItem("token");

    if (!token) {
        ordersList.innerHTML = `
            <p>Please login to view your orders.</p>
            <a href="login.html">Login</a>
        `;
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/orders/my-orders", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load orders.");
        }

        const orders = Array.isArray(data) ? data : data.orders;

        if (!orders || orders.length === 0) {
            ordersList.innerHTML = "<p>You have not placed any orders yet.</p>";
            return;
        }

        ordersList.innerHTML = orders.map(order => {
            const products = order.products || order.items || [];

            const productHTML = products.map(item => {
                const product = item.productId && typeof item.productId === "object"
                    ? item.productId
                    : item;

                const name = product.name || item.name || "Product";
                const quantity = item.quantity || 1;
                const price = product.price || item.price || 0;

                return `
                    <div class="my-order-product">
                        <span>${name}</span>
                        <span>Qty: ${quantity}</span>
                        <span>₹${(price * quantity).toLocaleString("en-IN")}</span>
                    </div>
                `;
            }).join("");

            const date = order.orderDate || order.createdAt;
            const formattedDate = date
                ? new Date(date).toLocaleDateString("en-IN")
                : "Not available";

            return `
                <div class="my-order-card">
                    <div class="my-order-header">
                        <h3>Order #${String(order._id).slice(-6)}</h3>
                        <span>${formattedDate}</span>
                    </div>

                    <div class="my-order-products">
                        ${productHTML}
                    </div>

                    <div class="my-order-footer">
                        <span>Payment: ${order.paymentMethod || "COD"}</span>
                        <strong>Total: ₹${Number(order.total || 0).toLocaleString("en-IN")}</strong>
                    </div>
                </div>
            `;
        }).join("");

    } catch (error) {
        console.error("My Orders Error:", error);
        ordersList.innerHTML = `<p>${error.message}</p>`;
    }
}

loadMyOrders();
