const Product = require('../models/Product');

exports.create = async (req,res) => {
  try {
    const { name, price, description } = req.body;
    if (!name || typeof price !== 'number') return res.status(400).json({ error: 'Invalid payload' });
    const p = new Product({ name, price, description });
    const saved = await p.save();
    res.status(201).json(saved);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.list = async (req,res) => {
  try {
    const list = await Product.find();
    res.json(list);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getById = async (req,res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req,res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) { res.status(400).json({ error: err.message }); }
};

exports.remove = async (req,res) => {
  try {
    const removed = await Product.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
