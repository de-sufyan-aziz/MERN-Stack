import { TryCatch } from "../middlewares/error.js";
import { Coupon } from "../models/coupon.js"
import ErrorHandler from "../utils/utility-class.js";

export const newCoupon = TryCatch(async (req, res, next) => {

    const { coupon, amount } = req.body;
    if (!coupon || !amount) next(new ErrorHandler("Please enter all fields."));

    await Coupon.create({ code: coupon, amount: amount });

    return res.status(201).json({
        status: true,
        message: `Coupon ${coupon} has been created.`
    })

})

export const applyDiscount = TryCatch(async (req, res, next) => {

    const { coupon } = req.query;
    if (!coupon) next(new ErrorHandler("Please enter Coupon."));

    const discount = await Coupon.findOne({ code: coupon });
    if (!discount) return next(new ErrorHandler("Invalid Coupon Code", 400))

    return res.status(200).json({
        status: true,
        discount: discount.amount
    })

})

export const allCoupon = TryCatch(async (req, res, next) => {

    const allCoupon = await Coupon.find({});
    console.log(allCoupon)

    return res.status(200).json({
        status: true,
        allCoupon
    })

})

export const deleteCoupon = TryCatch(async (req, res, next) => {

    const { id } = req.params;
    const coupon = await Coupon.findByIdAndDelete(id);

    if (!coupon) return next(new ErrorHandler("Coupon not found!", 400));

    return res.status(200).json({
        status: true,
        message: `Coupon ${coupon.code} has been deleted.`
    })

})