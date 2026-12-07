
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

console.log("Selected Product ID:", productId);

async function loadProductDetails() {
    try {
        if (!productId) {
            throw new Error("Invalid product ID in URL");
        }

        const response = await fetch("http://localhost:5000/api/products");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const allProducts = await response.json();

        const product = allProducts.find(
            item => Number(item.id) === productId
        );

        console.log("Selected Product:", product);

        if (!product) {
            document.querySelector(".product-info").innerHTML =
                "<h2>Product Not Found</h2><a href='index.html'>Back to Home</a>";
            return;
        }

        // Product image
        const image = document.getElementById("detail-image");
        image.src = product.image;
        image.alt = product.name;

        // Product name
        document.getElementById("detail-name").textContent =
            product.name;

        // Discounted price
        document.getElementById("detail-price").textContent =
            "₹" + Number(product.price).toLocaleString("en-IN");

        // Original price and discount
        const originalPriceElement =
            document.getElementById("detail-original-price");

        if (
            Number(product.discountPercentage) > 0 &&
            Number(product.originalPrice) > Number(product.price)
        ) {
            originalPriceElement.innerHTML =
                `<del>₹${Number(product.originalPrice).toLocaleString("en-IN")}</del>
                 <span class="discount-badge">${product.discountPercentage}% OFF</span>`;
        } else {
            originalPriceElement.textContent = "";
        }

        // Description
        document.getElementById("detail-description").textContent =
            product.description || "No description available.";

        // Stock
        document.querySelector(".stock").textContent =
            product.stock > 0
                ? `In Stock (${product.stock} available)`
                : "Out of Stock";

        // Quantity limit
        const quantityInput = document.getElementById("quantity");
        quantityInput.max = product.stock;

        if (product.stock <= 0) {
            quantityInput.disabled = true;
            document.getElementById("detail-add-cart").disabled = true;
        }

    } catch (error) {
        console.error("Product Details Error:", error);

        document.querySelector(".product-info").innerHTML =
            `<h2>Unable to load product</h2>
             <p>${error.message}</p>
             <a href="index.html">Back to Home</a>`;
    }
}

loadProductDetails();
