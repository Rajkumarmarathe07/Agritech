import Order from '../models/Order.js';
import asyncHandler from '../middleware/asyncHandler.js';

const mapOrder = (order) => ({
  id: order._id,
  items: order.items,
  totalAmount: order.totalAmount,
  status: order.status,
  createdAt: order.createdAt,
  updatedAt: order.updatedAt,
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: orders.map(mapOrder) });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, data: mapOrder(order) });
});

export const createOrder = asyncHandler(async (req, res) => {
  const items = Array.isArray(req.body.items) ? req.body.items : [];

  if (!items.length) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  const normalizedItems = items.map((item) => ({
    productId: item.productId,
    crop: item.crop,
    price: Number(item.price),
    quantity: Number(item.quantity) || 1,
    farmer: item.farmer,
    location: item.location,
    image: item.image,
  }));

  const totalAmount = normalizedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = await Order.create({
    user: req.user._id,
    items: normalizedItems,
    totalAmount,
  });

  res.status(201).json({ success: true, data: mapOrder(order) });
});

export const updateOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (req.body.status) {
    order.status = req.body.status;
  }

  await order.save();

  res.json({ success: true, data: mapOrder(order) });
});

export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, message: 'Order deleted successfully' });
});
