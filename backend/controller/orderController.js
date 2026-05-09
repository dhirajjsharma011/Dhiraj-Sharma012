const Order = require("../model/order");

// Generate unique order number
const generateOrderNumber = async () => {
  let orderNumber = "";
  let exists = true;

  while (exists) {
    orderNumber = Math.floor(1000000 + Math.random() * 9000000).toString();
    const existingOrder = await Order.findOne({ orderNumber });
    exists = Boolean(existingOrder);
  }

  return orderNumber;
};

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { userId, items, address, totalAmount } = req.body;

    if (!userId || !items || !Array.isArray(items) || items.length === 0 || !address) {
      return res.status(400).json({
        success: false,
        message: "Missing order details",
      });
    }

    const orderNumber = await generateOrderNumber();

    const order = await Order.create({
      userId,
      items,
      address,
      totalAmount,
      orderNumber,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get orders by user
exports.getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // ✅ optional improvement: more statuses allowed
    const validStatuses = ["pending", "confirmed", "rejected", "delivered"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};