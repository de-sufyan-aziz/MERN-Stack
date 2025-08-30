import { Product } from "../models/product.js"
import { TryCatch } from "../middlewares/error.js"
import ErrorHandler from "../utils/utility-class.js";
import { rm } from "fs";
import { myCache } from "../app.js";
import { invalidateCache } from "../utils/features.js";

// Create New Product
export const newProduct = TryCatch(async (req, res, next) => {
    const { name, price, stock, category } = req.body;
    const photo = req.file;

    if (!photo)
        return next(new ErrorHandler("Please upload a photo", 400))

    if (!name || !price || !stock || !category) {

        // Delete photo 
        rm(photo.path, () => {
            console.log("Photo Deleted")
        })
        return next(new ErrorHandler("Please enter all fields", 400))
    }

    await Product.create({ name, price, stock, category: category, photo: photo.path })

    await invalidateCache({ product: true });

    return res.status(201).json({
        success: true,
        message: "Product created successfully"
    })
})

// Latest Product
export const getLatestProduct = TryCatch(async (req, res, next) => {

    let products;

    if (myCache.has("latest-products")) {
        products = JSON.parse(myCache.get("latest-products"));
    }
    else {
        products = await Product.find({}).sort({ createdAt: -1 }).limit(5);     // -1: descending
        myCache.set("latest-product", JSON.stringify(products));    // Cache - for storing the data in memory for faster response
    }

    return res.status(200).json({
        success: true,
        products
    })

})

// Category Routes 
export const getCategories = TryCatch(async (req, res, next) => {

    let categories;

    if (myCache.has("categories")) {
        categories = JSON.parse(myCache.get("categories"));
    } else {
        categories = await Product.distinct("category");    // All unique (category) -- Distinct
        myCache.set("categories", JSON.stringify(categories));
    }

    return res.status(200).json({
        success: true,
        categories
    })
})

// Admin-Prducts
export const getAdminProducts = TryCatch(async (req, res, next) => {

    let products;

    if (myCache.has("all-products")) {
        products = JSON.parse(myCache.get("all-products"))

    } else {
        products = await Product.find({}).sort({ createdAt: -1 }).limit(5);  // -1: descending
        myCache.set("all-products", JSON.stringify(products));
    }

    return res.status(200).json({
        success: true,
        products
    })
})

// Get Single Product
export const getSingleProduct = TryCatch(async (req, res, next) => {

    const id = req.params.id;
    let product;

    if (myCache.has(`product - ${id}`)) {
        product = JSON.parse(myCache.get(`product - ${id}`))

    } else {
        product = await Product.findById(id);
        myCache.set(`product - ${id}`, JSON.stringify(product));
    }


    return res.status(200).json({
        success: true,
        product
    })
})

// Delete Product 
export const deleteProduct = TryCatch(async (req, res, next) => {

    const id = req.params.id;
    const product = await Product.findById(id);

    if (!product)
        return next(new ErrorHandler("Product not found!", 404))

    rm(product.photo, () => {
        console.log("Product photo deleted.")
    })

    await product.deleteOne();

    await invalidateCache({ product: true, productId: String(product._id) });

    return res.status(200).json({
        success: true,
        message: "Product has been Deleted!"
    })
})

// Update Product 
export const updateProduct = TryCatch(async (req, res, next) => {

    const { id } = req.params;
    const { name, price, stock, category } = req.body;
    const photo = req.file;
    const product = await Product.findById(id);

    if (!product)
        return next(new ErrorHandler("Invalid Product Id", 404))

    if (photo) {
        rm(product.photo, () => {
            console.log('Old photo has been deleted.')
        })
        product.photo = photo.path;
    }

    if (name) product.name = name;
    if (price) product.price = price;
    if (stock) product.stock = stock;
    if (category) product.category = category;

    await product.save();

    await invalidateCache({ product: true, productId: String(product._id) });

    return res.status(200).json({
        success: true,
        message: "Product has been Update Successfully!"
    })
})


// Get All Products
export const getAllProducts = TryCatch(async (req, res, next) => {

    const { search, category, sort, price } = req.query;
    const page = Number(req.query.page) || 1;

    const limit = Number(process.env.PRODUCT_PER_PAGE) || 8;
    const skip = (page - 1) * limit;

    const baseQuery = {};

    if (search)
        baseQuery.name = {
            $regex: search,     // find/match patterns
            $options: 'i',      // case insensitive
        };

    if (price)
        baseQuery.price = {
            $lte: Number(price)
        };

    if (category)
        baseQuery.category = category;

    const productsPromise = Product.find(baseQuery).sort(sort && { price: sort === "asc" ? 1 : -1 }).skip(skip).limit(limit);

    // Promise - for doing all await parallel work
    const [products, filteredOnlyProducts] = await Promise.all([
        productsPromise,
        Product.find(baseQuery)
    ])

    const totalPage = Math.ceil(filteredOnlyProducts.length / limit);


    return res.status(200).json({
        success: true,
        products,
        totalPage,
    })

})