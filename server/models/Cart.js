import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    title: { type: String },
    description: { type: String },
    mainImg: { type: String },
    size: { type: String },
    quantity: { type: Number, default: 1 },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 }
}, { timestamps: true })

export const Cart = mongoose.model('Cart', cartSchema);
