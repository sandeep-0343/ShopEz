import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/error.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30mb", extended: true }));
app.use(cors());

// Map the old paths to the new router handlers
// For frontend compatibility, we mount them at root or change frontend. 
// Since we have the Frontend to adjust, it's easier to keep the old endpoints mapped to the new routes.
// But we wrote our routes with base paths in mind? Actually the routes were written without them, let's look at authRoutes. router.post('/register'). So if mounted at root it's /register.
// The frontend calls /register, /login, /fetch-banner, /fetch-users, /fetch-products, /fetch-product-details/:id, /fetch-categories
// Wait, my routes definitions:
// productRoutes: /products, /products/:id
// cartRoutes: /cart, /cart/increase, /cart/decrease, /cart/remove
// orderRoutes: /orders, /orders/buy, /orders/cart, /orders/cancel, /orders/status
// adminRoutes: /banner, /categories, /users

// Since I wrote the routes with cleaner paths (e.g. /products instead of /fetch-products), 
// I must update the frontend API calls in Step 4. Let's just mount them cleanly.
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Add fallbacks for existing frontend endpoints to avoid breaking it immediately before refactoring frontend
// We can just redirect or redefine them temporarily. Better yet, we will just update the frontend's services/axios calls!

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/shopSmart';

mongoose.connect(MONGO_URI).then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch((e) => console.log(`Error in db connection ${e}`));