
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    originalPrice: {
        type: Number,
        default: null
    },
    discountPercentage: {
        type: Number,
        default: 0
    },
    category: {
        type: String,
        required: true
    },
    image: {
        type: String
    },
    description: {
        type: String
    },
    stock: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model("Product", productSchema);
