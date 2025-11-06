const Order = require('../models/Order');
const Product = require('../models/Product');
const pool = require('../mysql/pool');

exports.create = async (req,res) => {
  try {
    const userId = req.user.id;
    const { productIds } = req.body;
    if (!Array.isArray(productIds) || productIds.length === 0) return res.status(400).json({ error: 'productIds array required' });


    const [urows] = await pool.query('SELECT id FROM Users WHERE id = ?', [userId]);
    if (urows.length === 0) return res.status(400).json({ error: 'User not found' });


    const products = await Product.find({ _id: { $in: productIds } });
    if (products.length !== productIds.length) return res.status(400).json({ error: 'Some productIds invalid' });


    const totalAmount = products.reduce((s,p) => s + (p.price || 0), 0);

    const order = new Order({ userId, productIds, totalAmount });
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.list = async (req,res) => {
  try {
    const list = await Order.find();
    res.json(list);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.getById = async (req,res) => {
  try {
    const order = await Order.findById(req.params.id).populate('productIds');
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== req.user.id) return res.status(403).json({ error: 'Access denied' });
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req,res) => {
  try {
    const userId = req.user.id;
    const { productIds } = req.body;
    if (!Array.isArray(productIds) || productIds.length === 0) return res.status(400).json({ error: 'productIds array required' });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== userId) return res.status(403).json({ error: 'Cannot edit another user\'s order' });

    const products = await Product.find({ _id: { $in: productIds } });
    if (products.length !== productIds.length) return res.status(400).json({ error: 'Some productIds invalid' });

    order.productIds = productIds;
    order.totalAmount = products.reduce((s,p) => s + (p.price || 0), 0);
    const updated = await order.save();
    res.json(updated);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.remove = async (req,res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== req.user.id) return res.status(403).json({ error: 'Cannot delete another user\'s order' });

    await order.deleteOne();
    res.json({ message: 'Order deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
