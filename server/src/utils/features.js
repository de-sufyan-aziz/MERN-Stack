import { Product } from '../models/product.js'
import { myCache } from '../app.js'
import mongoose from 'mongoose'
import { Order } from "../models/order.js"

export const connectDB = (url) => {
    mongoose.connect(url, {
        dbName: `${process.env.DB_NAME}`
    })
        .then((c) => console.log(`Db connected to ${c.connection.host}`))
        .catch(e => console.log(`db error - ${e}`))
}

export const invalidateCache = async (product, order, admin, userId, orderId, productId) => {
    if (product) {
        const productKeys = ['latest-products', 'all-products', 'categories'];

        if (typeof productId === "String") productKeys.push(`product - ${productId}`)
        if (typeof productId === "object") productId.forEach(ids =>
            productKeys.push(`product - ${ids}`)
        )
        myCache.del(productKeys);   // Delete all IDs
    }

    if (order) {
        const orderKeys = ["all-orders", `order-${orderId}`]
        const orders = await Order.find({}).select("_id");   // IDs
        orders.forEach(ele => {
            orderKeys.push(`order - ${ele._id}`);   // pushing all IDs in orderKeys array
        });
        myCache.del(orderKeys);
    }

    if (admin) {
        const orderKeys = ["all-orders"]
        const orders = await Order.find({}).select("_id");   // IDs
        orders.forEach(ele => {
            orderKeys.push(`order - ${ele._id}`);   // pushing all IDs in productsKey array
        });
        myCache.del(orderKeys);
    }

}

export const reduceStock = async (orderItems) => {

    for (let i = 0; i < orderItems.length; i++) {
        const order = orderItems[i];
        const product = await Product.findById(order.productId);

        if (!product) throw new Error("Product not found!");
        product.stock -= order.quantity;

        product.save();
    }

}

// Calculate Percentage
export const calculatePercentage = (thisMonth, lastMonth) => {

    if (lastMonth == 0) return thisMonth * 100;
    const percentage = ((thisMonth - lastMonth) / lastMonth) * 100;

    return Number(percentage.toFixed(0));
}