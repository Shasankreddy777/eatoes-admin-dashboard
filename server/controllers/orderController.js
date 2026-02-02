const Order = require("../models/Order")

const getOrders = async (req, res) => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .populate("items.menuItem")

  res.json(orders)
}

const createOrder = async (req, res) => {
  const count = await Order.countDocuments()

  const order = await Order.create({
    ...req.body,
    orderNumber: `ORD-${count + 1}`
  })

  res.status(201).json(order)
}

const updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  )

  res.json(order)
}

module.exports = {
  getOrders,
  createOrder,
  updateOrderStatus
}
