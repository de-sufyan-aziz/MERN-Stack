import express from "express";
import { newProduct, getLatestProduct, getCategories, getSingleProduct, deleteProduct, updateProduct, getAdminProducts, getAllProducts } from "../controllers/product.js"
import { adminOnly, isLogin } from "../middlewares/auth.js";
import { singleUpload } from "../middlewares/multer.js"

// Router
const app = express.Router();

// Create New Product - /api/v1/product/new
app.post('/new', adminOnly, singleUpload, newProduct);

// Get Latest Product - /api/v1/product/latest
app.get('/latest', getLatestProduct);

// Get Latest Product - /api/v1/product/searching&sorting
app.get('/all', getAllProducts);

// Get Categories - /api/v1/product/categories
app.get('/categories', getCategories);

// Get All Products Admin Only - /api/v1/product/admin-products
app.get('/admin-products', adminOnly, getAdminProducts)

// To Update or Delete the Product - /api/v1/product/:dynamicId
app.route('/:id')
    .get(getSingleProduct)
    .put(adminOnly, singleUpload, updateProduct)
    .delete(adminOnly, deleteProduct)


export default app;