
// Homepage product rendering and filtering

let selectedCategory = "All";
let selectedSort = "default";
let saleOnly = false;

// Display products
function displayProducts(productList) {
    const container = document.getElementById("product-container");
    const countElement = document.getElementById("product-count");

    if (!container) return;

    if (countElement) {
        countElement.textContent =
            `Showing ${productList.length} products`;
    }

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    container.innerHTML = productList.map(product => {

        let stockText = "In Stock";
        let stockClass = "in-stock";

        if (product.stock <= 0) {
            stockText = "Out of Stock";
            stockClass = "out-of-stock";
        } else if (product.stock <= 5) {
            stockText = `Only ${product.stock} left`;
            stockClass = "low-stock";
        }

        const hasDiscount =
            Number(product.discountPercentage) > 0 &&
            Number(product.originalPrice) > Number(product.price);

        const discountBadge = hasDiscount
            ? `<span class="discount-badge">${product.discountPercentage}% OFF</span>`
            : "";

        const originalPrice = hasDiscount
            ? `<span class="original-price">₹${Number(product.originalPrice).toLocaleString("en-IN")}</span>`
            : "";

        return `
            <div class="product-card">

                <a href="product.html?id=${product.id}" class="product-link">

                    <div class="product-image-wrapper">

                        ${discountBadge}

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            class="product-image"
                            onerror="this.src='https://placehold.co/500x400?text=No+Image'"
                        >

                    </div>

                    <div class="product-info">

                        <p class="product-category">
                            ${product.category}
                        </p>

                        <h3 class="product-title">
                            ${product.name}
                        </h3>

                        <div class="product-pricing">

                            <p class="product-price">
                                ₹${Number(product.price).toLocaleString("en-IN")}
                            </p>

                            ${originalPrice}

                        </div>

                        <span class="stock-badge ${stockClass}">
                            ${stockText}
                        </span>

                    </div>
                </a>

                <button
                    class="add-cart-btn"
                    data-id="${product.id}"
                    ${product.stock <= 0 ? "disabled" : ""}
                >
                    ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>

            </div>
        `;
    }).join("");
}

// Filter and sort products
function filterProducts() {

    const searchInput = document.getElementById("search-input");

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category.toLowerCase() === selectedCategory.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesSale =
            !saleOnly || Number(product.discountPercentage) > 0;

        return matchesCategory && matchesSearch && matchesSale;
    });

    if (selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }
           
    console.log("Sale Only:", saleOnly);
console.log("Discounted Products:", filteredProducts.length);
console.log(filteredProducts);
    displayProducts(filteredProducts);
}

// Category buttons
document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.dataset.category || "All";

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterProducts();
    });

});

// Search input
const searchInput = document.getElementById("search-input");

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

// Search button
const searchButton = document.getElementById("search-btn");

if (searchButton) {
    searchButton.addEventListener("click", filterProducts);
}

// Sorting dropdown
const sortDropdown = document.getElementById("sort-products");

if (sortDropdown) {
    sortDropdown.addEventListener("change", function () {
        selectedSort = this.value;
        filterProducts();
    });
}

// Sale banner button
// Sale banner button
const saleButton = document.getElementById("sale-btn");

console.log("Sale button found:", saleButton);

if (saleButton) {
    saleButton.addEventListener("click", function () {

        console.log("Sale button clicked!");

        saleOnly = true;
        selectedCategory = "All";

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
}
// Add to Cart using event delegation
const productContainer = document.getElementById("product-container");

if (productContainer) {

    productContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".add-cart-btn");

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        const productId = Number(button.dataset.id);

        if (typeof addToCart === "function") {
            addToCart(productId, 1);
        } else {
            console.error("addToCart function not found!");
        }

    });
}

// Products loaded from MongoDB
window.addEventListener("productsLoaded", function () {
    console.log("Displaying products on homepage...");
    filterProducts();
});

// Initial display
if (typeof products !== "undefined") {
    filterProducts();
}
