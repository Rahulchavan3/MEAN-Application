const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  userId: { type: Number, required: true }, // MySQL user id
  productIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  totalAmount: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
