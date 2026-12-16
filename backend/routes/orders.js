
const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// Place new order
router.post("/", async (req, res) => {
  try {
    const {
      customerName,
      phone,
      address,
      items,
      totalAmount
    } = req.body;

    if (
      !customerName ||
      !phone ||
      !address ||
      !items ||
      items.length === 0 ||
      totalAmount === undefined
    ) {
      return res.status(400).json({
        message: "Please provide complete order details"
      });
    }

    const order = await Order.create({
      customerName,
      phone,
      address,
      items,
      totalAmount
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1
    });

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
