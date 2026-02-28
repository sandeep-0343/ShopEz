import { Product } from '../models/Product.js';
import { Admin } from '../models/Admin.js';

export const fetchProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Error occured' });
    }
}

export const fetchProductDetails = async (req, res) => {
    const id = req.params.id;
    try {
        const product = await Product.findById(id);
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const addNewProduct = async (req, res) => {
    const { productName, productDescription, productMainImg, productCarousel, productSizes, productGender, productCategory, productNewCategory, productPrice, productDiscount } = req.body;
    try {
        let category = productCategory;
        if (productCategory === 'new category') {
            const admin = await Admin.findOne();
            if (admin) {
                admin.categories.push(productNewCategory);
                await admin.save();
            } else {
                const newAdmin = new Admin({ categories: [productNewCategory] });
                await newAdmin.save();
            }
            category = productNewCategory;
        }
        const newProduct = new Product({ title: productName, description: productDescription, mainImg: productMainImg, carousel: productCarousel, category: category, sizes: productSizes, gender: productGender, price: productPrice, discount: productDiscount });
        await newProduct.save();
        res.json({ message: "product added!!" });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const updateProduct = async (req, res) => {
    const { productName, productDescription, productMainImg, productCarousel, productSizes, productGender, productCategory, productNewCategory, productPrice, productDiscount } = req.body;
    try {
        let category = productCategory;
        if (productCategory === 'new category') {
            const admin = await Admin.findOne();
            if (admin) {
                admin.categories.push(productNewCategory);
                await admin.save();
            }
            category = productNewCategory;
        }

        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Not found" });

        product.title = productName;
        product.description = productDescription;
        product.mainImg = productMainImg;
        product.carousel = productCarousel;
        product.category = category;
        product.sizes = productSizes;
        product.gender = productGender;
        product.price = productPrice;
        product.discount = productDiscount;

        await product.save();
        res.json({ message: "product updated!!" });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "product deleted!!" });
    } catch (err) {
        res.status(500).json({ message: "Error occured" });
    }
}
