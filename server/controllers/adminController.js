import { Admin } from '../models/Admin.js';
import { User } from '../models/User.js';

export const fetchBanner = async (req, res) => {
    try {
        const admin = await Admin.findOne();
        res.json(admin ? admin.banner : "");
    } catch (err) {
        res.status(500).json({ message: 'Error occured' });
    }
}

export const updateBanner = async (req, res) => {
    const { banner } = req.body;
    try {
        let admin = await Admin.findOne();
        if (!admin) {
            admin = new Admin({ banner: banner, categories: [] });
        } else {
            admin.banner = banner;
        }
        await admin.save();
        res.json({ message: "banner updated" });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const fetchCategories = async (req, res) => {
    try {
        let admin = await Admin.findOne();
        if (!admin) {
            admin = new Admin({ banner: "", categories: [] });
            await admin.save();
        }
        return res.json(admin.categories);
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const fetchUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Error occured' });
    }
}
