const express = require("express");

const {
  placeOrder,
  myOrders,
  allOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/my-orders", protect, myOrders);

router.get("/", protect, adminOnly, allOrders);

router.patch(
  "/:id/status",
  protect,
  adminOnly,
  updateOrderStatus
);

module.exports = router;
