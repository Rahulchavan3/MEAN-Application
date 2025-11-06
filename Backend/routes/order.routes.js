const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/order.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/', verifyToken, ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', verifyToken, ctrl.getById);
router.put('/:id', verifyToken, ctrl.update);
router.delete('/:id', verifyToken, ctrl.remove);

module.exports = router;
