
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

// Create order
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { customer, items, paymentMethod } = req.body;

        if (
            !customer?.name ||
            !customer?.email ||
            !customer?.phone ||
            !customer?.address ||
            !customer?.city ||
            !customer?.pincode ||
            !items?.length ||
            !paymentMethod
        ) {
            return res.status(400).json({
                message: "Please provide all required details."
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findOne({
                id: item.productId
            });

            if (!product) {
                return res.status(404).json({
                    message: "Product not found."
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Invalid quantity."
                });
            }

            if (product.stock < quantity) {
                return res.status(400).json({
                    message: `${product.name} has insufficient stock.`
                });
            }

            totalAmount += product.price * quantity;

            orderItems.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity,
                image: product.image
            });
        }

        const savedOrder = await Order.create({
            userId: req.user.id,
            customer,
            items: orderItems,
            totalAmount,
            paymentMethod
        });

        res.status(201).json({
            message: "Order placed successfully!",
            order: savedOrder
        });

    } catch (error) {
        console.error("Order Error:", error);
        res.status(500).json({
            message: "Failed to place order."
        });
    }
});

// Get only logged-in user's orders
router.get("/my-orders", authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
