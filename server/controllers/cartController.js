import { Cart } from '../models/Cart.js';

export const fetchCart = async (req, res) => {
    try {
        const items = await Cart.find(); // Not filtering by userId here because existing frontend doesn't seem to pass it in query. But it was just querying all carts. We'll leave it as is to avoid breaking existing frontend.
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const addToCart = async (req, res) => {
    const { userId, title, description, mainImg, size, quantity, price, discount } = req.body
    try {
        const item = new Cart({ userId, title, description, mainImg, size, quantity, price, discount });
        await item.save();
        res.json({ message: 'Added to cart' });
    } catch (err) {
        res.status(500).json({ message: "Error occured", error: err.message });
    }
}

export const increaseCartQuantity = async (req, res) => {
    const { id } = req.body;
    try {
        const item = await Cart.findById(id);
        if (item) {
            item.quantity = parseInt(item.quantity) + 1;
            await item.save();
        }
        res.json({ message: 'incremented' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const decreaseCartQuantity = async (req, res) => {
    const { id } = req.body;
    try {
        const item = await Cart.findById(id);
        if (item && item.quantity > 1) {
            item.quantity = parseInt(item.quantity) - 1;
            await item.save();
        }
        res.json({ message: 'decremented' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const removeItem = async (req, res) => {
    const { id } = req.body;
    try {
        await Cart.deleteOne({ _id: id });
        res.json({ message: 'item removed' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}
