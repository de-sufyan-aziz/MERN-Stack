import { Order } from "../models/order.js";
import { Product } from "../models/product.js";
import { TryCatch } from "../middlewares/error.js";
import { invalidateCache, reduceStock } from "../utils/features.js";
import { isLogin } from "../middlewares/auth.js";
import ErrorHandler from "../utils/utility-class.js";
import { User } from "../models/user.js";
import { myCache } from "../app.js";


export const newOrder = TryCatch(async (req, res, next) => {
    const { shippingInfo, orderItems, shippingCharges, tax, total, discount, status, subTotal } = req.body;

    const { id: user } = req.query;

    if (!orderItems || !shippingInfo || !user || !tax || !total || !status || !subTotal) return next(new Error("Please Enter all Fields"));

    const order = await Order.create({ shippingInfo, orderItems, user, tax, total, discount, status, subTotal, shippingCharges });

    await reduceStock(orderItems);
    await invalidateCache({ product: false, order: true, admin: true, userId: order.user, orderId: order.id, productId: order.orderItems.map((ele) => String(ele.productId)) })

    return res.status(201).json({
        success: true,
        message: "Order place successfully"
    })
})

export const myOrder = TryCatch(async (req, res, next) => {

    const { id: user } = req.query;
    const key = `my-orders-${user}`;

    let orders = [];

    if (myCache.has(key)) orders = JSON.parse(myCache.get(key))
    else {
        orders = await Order.find({ user })
        myCache.set(key, JSON.stringify(orders))
    }

    orders = await Order.find({ user });

    return res.status(200).json({
        success: true,
        orders
    })
})

export const allOrders = TryCatch(async (req, res, next) => {

    const key = 'all-orders';
    let orders = [];

    if (myCache.has(key)) orders = JSON.parse(myCache.get(key))
    else {
        orders = await Order.find().populate("user", "name");     // inside orders --> user inside user --> name
        myCache.set(key, JSON.stringify(orders))
    }

    return res.status(200).json({
        success: true,
        orders
    })
})

export const getSingleOrder = TryCatch(async (req, res, next) => {

    const { id } = req.params;
    const key = `order-${id}`;
    let order;

    if (myCache.has(key)) order = JSON.parse(myCache.get(key))
    else {
        order = await Order.findById(id).populate('user', 'name');

        if (!order) return next(new ErrorHandler("Order Not Found!", 404))

        myCache.set(key, JSON.stringify(order))
    }

    return res.status(200).json({
        success: true,
        order
    })
})

export const proccessOrder = TryCatch(async (req, res, next) => {

    const { id } = req.params;
    const order = await Order.findById(id)

    if (!order) return next(new ErrorHandler("Error not found", 404));

    switch (order.status) {
        case "Processes":
            order.status = "Shipped"
            break

        case "Shipped":
            order.status = "Delivered"
            break

        default:
            order.status = "Delivered"
            break
    }

    console.log(order.status)
    await invalidateCache({ product: false, order: true, admin: true, userId: order.user, orderId: id })

    return res.status(200).json({
        success: true,
        message: "Order Proccessed Succesfully"
    })
})

// Created By Me 
export const editOrder = TryCatch(async (req, res, next) => {

    const { id: userId } = req.query;
    const { orderId, address, city, state, country, pincode } = req.body;

    const order = await Order.findOne({ orderId });
    if (!order) return next(new ErrorHandler("Order not found!", 404));
    if (userId !== order.user) return next(new ErrorHandler("No order place!", 404));

    if (address) order.shippingInfo.address = address;
    if (city) order.shippingInfo.city = city;
    if (state) order.shippingInfo.state = state;
    if (country) order.shippingInfo.country = country;
    if (pincode) order.shippingInfo.pincode = pincode;

    await order.save();

    // order.orderItems.forEach(ele => {
    //     ele.id ===
    // })

    return res.status(200).json({
        success: true,
        message: "Order has been updated"
    })
})

export const deleteOrder = TryCatch(async (req, res, next) => {

    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) return next(new ErrorHandler("Order Not Found!", 404))

    await Order.findByIdAndDelete(id);
    await invalidateCache({ product: false, order: true, admin: true, userId: order.user, orderId: id })

    return res.status(200).json({
        success: true,
        message: "Order has been Deleted"
    })
})