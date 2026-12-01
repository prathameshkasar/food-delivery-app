const Food = require("../models/Food");
const Order = require("../models/Order");

const placeOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, phone } = req.body;

    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 20 ||
      typeof deliveryAddress !== "string" ||
      !deliveryAddress.trim() ||
      typeof phone !== "string" ||
      !phone.trim()
    ) {
      return res.status(400).json({
        message: "Provide valid order items, address and phone"
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return res.status(400).json({
          message: "Invalid item quantity"
        });
      }

      const food = await Food.findOne({
        _id: item.foodId,
        isAvailable: true
      });

      if (!food) {
        return res.status(400).json({
          message: "A selected food item is unavailable"
        });
      }

      orderItems.push({
        food: food._id,
        name: food.name,
        price: food.price,
        quantity
      });

      totalAmount += food.price * quantity;
    }

    const order = await Order.create({
      customer: req.user._id,
      items: orderItems,
      deliveryAddress: deliveryAddress.trim(),
      phone: phone.trim(),
      totalAmount
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to place order" });
  }
};

const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      customer: req.user._id
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Unable to retrieve orders" });
  }
};

const allOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Unable to retrieve orders" });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "Preparing",
      "Out for delivery",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: "Unable to update order status" });
  }
};

module.exports = {
  placeOrder,
  myOrders,
  allOrders,
  updateOrderStatus
};
