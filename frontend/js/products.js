// Products data (fallback)
var products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Experience high-quality sound with comfortable wireless headphones.",
        stock: 20
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Track your fitness and stay connected with this stylish smartwatch.",
        stock: 15
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable running shoes for everyday use.",
        stock: 12
    },
    {
        id: 4,
        name: "Travel Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "A spacious and durable backpack for travel and college.",
        stock: 25
    }
];

// Fetch products from MongoDB through backend API
async function loadProducts() {
    try {
        const response = await fetch("http://localhost:5000/api/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products from server");
        }

        const data = await response.json();

        products = data;

        console.log("Products loaded from MongoDB:", products);

        // Notify other scripts that products have loaded
        window.dispatchEvent(new Event("productsLoaded"));

    } catch (error) {
        console.error("Product API Error:", error.message);
        console.log("Using fallback products.");
    }
}

loadProducts();