import express from 'express';
import { fetchProducts, fetchProductDetails, addNewProduct, updateProduct, deleteProduct } from '../controllers/productController.js';

const router = express.Router();

router.get('/', fetchProducts);
router.get('/:id', fetchProductDetails);
router.post('/', addNewProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;
