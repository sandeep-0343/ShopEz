import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    banner: { type: String },
    categories: { type: Array, default: [] }
}, { timestamps: true });

export const Admin = mongoose.model('Admin', adminSchema);
