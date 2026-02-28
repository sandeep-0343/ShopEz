import express from 'express';
import { fetchBanner, updateBanner, fetchCategories, fetchUsers } from '../controllers/adminController.js';

const router = express.Router();

router.get('/banner', fetchBanner);
router.post('/banner', updateBanner);
router.get('/categories', fetchCategories);
router.get('/users', fetchUsers);

export default router;
