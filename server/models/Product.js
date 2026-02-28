import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    mainImg: { type: String },
    carousel: { type: Array, default: [] },
    sizes: { type: Array, default: [] },
    category: { type: String, required: true },
    gender: { type: String },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 }
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
