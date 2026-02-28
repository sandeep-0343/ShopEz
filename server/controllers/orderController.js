import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';

export const fetchOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Error occured' });
    }
}

export const buyProduct = async (req, res) => {
    const { userId, name, email, mobile, address, pincode, title, description, mainImg, size, quantity, price, discount, paymentMethod, orderDate } = req.body;
    try {
        const newOrder = new Order({ userId, name, email, mobile, address, pincode, title, description, mainImg, size, quantity, price, discount, paymentMethod, orderDate })
        await newOrder.save();
        res.json({ message: 'order placed' });
    } catch (err) {
        res.status(500).json({ message: "Error occured", error: err.message });
    }
}

export const placeCartOrder = async (req, res) => {
    const { userId, name, mobile, email, address, pincode, paymentMethod, orderDate } = req.body;
    try {
        const cartItems = await Cart.find({ userId });
        const ordersToInsert = cartItems.map((item) => {
            return { userId, name, email, mobile, address, pincode, title: item.title, description: item.description, mainImg: item.mainImg, size: item.size, quantity: item.quantity, price: item.price, discount: item.discount, paymentMethod, orderDate };
        })

        if (ordersToInsert.length > 0) {
            await Order.insertMany(ordersToInsert);
            await Cart.deleteMany({ userId });
        }
        res.json({ message: 'Order placed' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const cancelOrder = async (req, res) => {
    const { id } = req.body;
    try {
        const order = await Order.findById(id);
        if (order) {
            order.orderStatus = 'cancelled';
            await order.save();
        }
        res.json({ message: 'order cancelled' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const updateOrderStatus = async (req, res) => {
    const { id, updateStatus } = req.body;
    try {
        const order = await Order.findById(id);
        if (order) {
            order.orderStatus = updateStatus;
            await order.save();
        }
        res.json({ message: 'order status updated' });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}
