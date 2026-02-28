import express from 'express';
import { fetchOrders, buyProduct, placeCartOrder, cancelOrder, updateOrderStatus } from '../controllers/orderController.js';

const router = express.Router();

router.get('/', fetchOrders);
router.post('/buy', buyProduct);
router.post('/cart', placeCartOrder);
router.put('/cancel', cancelOrder);
router.put('/status', updateOrderStatus);

export default router;
