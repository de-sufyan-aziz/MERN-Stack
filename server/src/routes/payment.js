import express from "express";
import { newCoupon, applyDiscount, allCoupon, deleteCoupon } from "../controllers/payment.js"
import { adminOnly } from "../middlewares/auth.js"

const app = express.Router();

// route - /api/v1/payment/discount
app.get('/discount', applyDiscount);

// route - /api/v1/payment/coupon/new
app.post('/coupon/new', adminOnly, newCoupon);

// route - /api/v1/payment/all/coupon
app.get('/all/coupon', adminOnly, allCoupon);


// route - /api/v1/payment/coupon
app.route('/coupon/:id')
    .delete(adminOnly, deleteCoupon)


export default app;