
const dns = require("dns");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const products = [
    // ELECTRONICS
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
        id: 5,
        name: "Bluetooth Speaker",
        price: 1299,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
        description: "Portable speaker with powerful sound and deep bass.",
        stock: 18
    },
    {
        id: 6,
        name: "Digital Camera",
        price: 8999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        description: "Capture your favourite moments with this digital camera.",
        stock: 8
    },
    {
        id: 7,
        name: "Gaming Controller",
        price: 1799,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=500",
        description: "Comfortable gaming controller for an enhanced gaming experience.",
        stock: 14
    },
    {
        id: 8,
        name: "Laptop",
        price: 45999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        description: "Powerful laptop for work, study and entertainment.",
        stock: 7
    },

    // FASHION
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
        id: 9,
        name: "Casual T-Shirt",
        price: 599,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        description: "Stylish and comfortable cotton T-shirt.",
        stock: 30
    },
    {
        id: 10,
        name: "Denim Jacket",
        price: 1899,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        description: "Classic denim jacket for a timeless look.",
        stock: 10
    },
    {
        id: 11,
        name: "Sunglasses",
        price: 799,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        description: "Modern sunglasses with a stylish design.",
        stock: 22
    },
    {
        id: 12,
        name: "Wrist Watch",
        price: 1599,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
        description: "Elegant wrist watch for everyday wear.",
        stock: 16
    },
    {
        id: 13,
        name: "Casual Hoodie",
        price: 1299,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
        description: "Soft and comfortable hoodie for casual outings.",
        stock: 19
    },

    // ACCESSORIES
    {
        id: 4,
        name: "Travel Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "A spacious and durable backpack for travel and college.",
        stock: 25
    },
    {
        id: 14,
        name: "Leather Wallet",
        price: 499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
        description: "Compact wallet with a premium look.",
        stock: 25
    },
    {
        id: 15,
        name: "Travel Bag",
        price: 1499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Spacious travel bag for your weekend trips.",
        stock: 12
    },
    {
        id: 16,
        name: "Classic Handbag",
        price: 1199,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
        description: "Elegant handbag for everyday use.",
        stock: 15
    },
    {
        id: 17,
        name: "Sports Cap",
        price: 399,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500",
        description: "Comfortable cap for outdoor activities.",
        stock: 30
    },
    {
        id: 18,
        name: "Leather Belt",
        price: 699,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1624222247344-550fb8f7b7f4?w=500",
        description: "Stylish belt suitable for casual and formal outfits.",
        stock: 20
    },

    // HOME
    {
        id: 19,
        name: "Table Lamp",
        price: 899,
        category: "Home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        description: "Modern table lamp for your bedroom or workspace.",
        stock: 14
    },
    {
        id: 20,
        name: "Coffee Mug",
        price: 299,
        category: "Home",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
        description: "Beautiful ceramic mug for your favourite beverages.",
        stock: 40
    },
    {
        id: 21,
        name: "Decorative Plant",
        price: 499,
        category: "Home",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
        description: "Add a refreshing touch to your home with this plant.",
        stock: 20
    },
    {
        id: 22,
        name: "Modern Chair",
        price: 3499,
        category: "Home",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
        description: "Comfortable modern chair for your living space.",
        stock: 6
    },
    {
        id: 23,
        name: "Wall Clock",
        price: 799,
        category: "Home",
        image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500",
        description: "Minimal wall clock for modern home interiors.",
        stock: 12
    },
    {
        id: 24,
        name: "Cushion Set",
        price: 699,
        category: "Home",
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
        description: "Soft decorative cushions for your sofa.",
        stock: 18
    }
];

// Sale discounts for selected products
const saleDiscounts = {
    1: 20,  // Wireless Headphones - 20%
    2: 15,  // Smart Watch - 15%
    3: 25,  // Running Shoes - 25%
    5: 10,  // Bluetooth Speaker - 10%
    6: 12,  // Digital Camera - 12%
    9: 20,  // Casual T-Shirt - 20%
    4: 15,  // Travel Backpack - 15%
    19: 10  // Table Lamp - 10%
};

// Calculate discounted prices
const productsWithDiscounts = products.map(product => {

    const discountPercentage = saleDiscounts[product.id] || 0;
    const originalPrice = product.price;

    const discountedPrice = Math.round(
        originalPrice - (originalPrice * discountPercentage / 100)
    );

    return {
        ...product,
        originalPrice: originalPrice,
        discountPercentage: discountPercentage,
        price: discountedPrice
    };
});


async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Product.bulkWrite(
            productsWithDiscounts.map(product => ({
                updateOne: {
                    filter: { id: product.id },
                    update: { $set: product },
                    upsert: true
                }
            }))
        );

        console.log("24 products saved successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();
