import express from 'express';
import { fetchCart, addToCart, increaseCartQuantity, decreaseCartQuantity, removeItem } from '../controllers/cartController.js';

const router = express.Router();

router.get('/', fetchCart);
router.post('/', addToCart);
router.put('/increase', increaseCartQuantity);
router.put('/decrease', decreaseCartQuantity);
router.put('/remove', removeItem);

export default router;
