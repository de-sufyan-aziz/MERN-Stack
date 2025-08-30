
import ErrorHandler from "../utils/utility-class.js"
import { TryCatch } from "./error.js"
import { User } from "../models/user.js"

// Middleware for Only Admin
export const adminOnly = TryCatch(async (req, res, next) => {

    const { id } = req.query;

    if (!id)
        return next(new ErrorHandler("Please Signin to proceed.", 401));

    const user = await User.findById(id);

    if (!user)
        return (next(new ErrorHandler("SignUp to create an account.", 401)));

    if (user.role !== "admin")
        return (next(new ErrorHandler("You don't have permissions.", 400)));

    next();
})

// Login 
export const isLogin = TryCatch(async (req, res, next) => {
    const { id } = req.query;

    if (!id)
        return res.status(400).json({
            success: false,
            message: 'Login to proceed.'
        })

    next();
})