import { TryCatch } from "../middlewares/error.js";
import { myCache } from '../app.js'
import { Product } from "../models/product.js";
import { User } from "../models/user.js";
import { Order } from "../models/order.js";
import { calculatePercentage } from "../utils/features.js";


export const getDashboardStats = TryCatch(async (req, res, next) => {

    let stats;

    if (myCache.has('admin-stats')) {
        stats = JSON.parse(myCache.get('admin-stats'))
    }
    else {
        const today = new Date();

        // Six months orders
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);   //  JavaScript Auto abs(-6)

        const lastSixMonthOrdersPromise = Order.find({
            createdAt: {
                $gte: sixMonthsAgo,
                $lte: today
            }
        });

        // Transaction

        const latestTransactionPromise = Order.find({}).select(["orderItems", "discount", "total", "status"]).limit(4)

        // Last month and Current Month Objects for Database fetching
        const thisMonth = {
            start: new Date(today.getFullYear(), today.getMonth(), 1),
            end: today
        };

        const lastMonth = {
            start: new Date(today.getFullYear(), today.getMonth() - 1, 1),
            end: new Date(today.getFullYear(), today.getMonth(), 0)
        };

        // Product Promise
        const thisMonthProductsPromise = Product.find({
            createdAt: {
                $gte: thisMonth.start,
                $lte: thisMonth.end
            }
        })
        const lastMonthProductsPromise = Product.find({
            createdAt: {
                $gte: lastMonth.start,
                $lte: lastMonth.end
            }
        })

        // User Promise
        const thisMonthUsersPromise = User.find({
            createdAt: {
                $gte: thisMonth.start,
                $lte: thisMonth.end
            }
        })
        const lastMonthUsersPromise = User.find({
            createdAt: {
                $gte: lastMonth.start,
                $lte: lastMonth.end
            }
        })

        // Order Promise
        const thisMonthOrdersPromise = Order.find({
            createdAt: {
                $gte: thisMonth.start,
                $lte: thisMonth.end
            }
        })
        const lastMonthOrdersPromise = Order.find({
            createdAt: {
                $gte: lastMonth.start,
                $lte: lastMonth.end
            }
        })
        const [thisMonthOrders, thisMonthProducts, thisMonthUsers, lastMonthOrders, lastMonthProducts, lastMonthUsers, productsCount, usersCount, allOrders, lastSixMonthOrders, categories, femaleCount, latestTransaction]
            =
            await Promise.all([thisMonthOrdersPromise, thisMonthProductsPromise, thisMonthUsersPromise, lastMonthOrdersPromise, lastMonthProductsPromise, lastMonthUsersPromise, Product.countDocuments(), User.countDocuments(), Order.find({}).select('total'), lastSixMonthOrdersPromise, Product.distinct("category"), User.countDocuments({ gender: "female" }), latestTransactionPromise])

        // Revenue
        const thisMonthRevenue = thisMonthOrders.reduce((total, order) =>
            total + (order.total || 0), 0
        )

        const lastMonthRevenue = lastMonthOrders.reduce((total, order) =>
            total + (order.total || 0), 0
        )
        const revenue = await allOrders.reduce((total, order) =>
            total + (order.total || 0), 0
        )
        const count = {
            revenue,
            products: productsCount,
            users: usersCount,
            orders: allOrders.length
        }

        // Last six month orders
        const orderMonthsCount = new Array(6).fill(0);
        const orderMonthsRevenue = new Array(6).fill(0);

        lastSixMonthOrders.forEach((order) => {
            const creationDate = order.createdAt;
            const monthDiff = today.getMonth() - creationDate.getMonth();

            if (monthDiff < 6) {
                orderMonthsCount[5 - monthDiff] += 1;
                orderMonthsRevenue[5 - monthDiff] += order.total;
            }
        })

        // Categories
        const categoriesCountPromise = categories.map(
            (category) => Product.countDocuments({ category })      // counts how many products are in that category
        )
        const categoriesCount = await Promise.all(categoriesCountPromise);

        const categoryCount = [];

        categories.forEach((categoryName, idx) => {
            categoryCount.push({
                [categoryName]: Math.round((categoriesCount[idx] / productsCount) * 100),
            })
        })

        // Percentage Calculation Functions in the object
        const percent = {
            revenue: calculatePercentage(thisMonthRevenue, lastMonthRevenue),
            products: calculatePercentage(thisMonthProducts.length, lastMonthProducts.length),
            users: calculatePercentage(thisMonthUsers.length, lastMonthUsers.length),
            orders: calculatePercentage(thisMonthOrders.length, lastMonthOrders.length)
        };

        // User/Gender
        const userRatio = {
            'male': usersCount - femaleCount,
            'female': femaleCount
        };

        // Transaction Modify
        const transactionArr = [];
        latestTransaction.map((i) => {
            transactionArr.push({
                "id": i._id,
                "discount": i.discount,
                "total": i.total,
                "quantity": i.orderItems.length,
                "status": i.status,
            })
        })

        // Because we returning the stats object, this will call all three fns
        stats = {
            transactionArr,
            userRatio,
            categoryCount,
            percent,
            count,
            chart: {
                orders: orderMonthsCount,
                revenue: orderMonthsRevenue
            },
        };

        myCache.set("admin-stats", JSON.stringify(stats));

    }

    return res.status(200).json({
        success: true,
        stats
    })
})

export const getBarCharts = TryCatch(async (req, res, next) => {


    return res.status(200).json({
        success: true,

    })
})

export const getLineCharts = TryCatch(async (req, res, next) => {


    return res.status(200).json({
        success: true,

    })
})

export const getPieCharts = TryCatch(async (req, res, next) => {


    return res.status(200).json({
        success: true,

    })
})