import { TryCatch } from '../middlewares/error.js'
import { User } from '../models/user.js'
import ErrorHandler from '../utils/utility-class.js'


// New User Controller 
export const newUser = TryCatch(async (req, res, next) => {
    const { name, email, photo, gender, dob } = req.body;

    let user = await User.findOne({ email });

    if (user) {
        return res.status(200).json({
            success: true,
            message: `Welcome Back, ${user.name}`
        });
    }

    if (!name || !email || !photo || !gender || !dob)
        return next(new ErrorHandler("Please add all fields.", 400));

    user = await User.create({
        name,
        email,
        photo,
        gender,
        dob: new Date(dob),
        role: "admin"
    });

    return res.status(201).json({
        success: true,
        message: `Welcome, ${user.name}`
    });
});


// All User Route
export const getAllUser = TryCatch(async (req, res, next) => {
    const users = await User.find({});

    return res.status(200).json({
        success: true,
        users
    })
})


// Single User
export const getUser = TryCatch(async (req, res, next) => {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user)
        return next(new ErrorHandler("Invalid Id", 400))

    return res.status(200).json({
        success: true,
        user
    })
})


// Delete User
export const delUser = TryCatch(async (req, res, next) => {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user)
        return next(new ErrorHandler("Invalid Id user not found", 400));

    await user.deleteOne();


    return res.status(200).json({
        success: true,
        message: `Name: ${delUser.name} ID: ${delUser.id} has been deleted`
    })
})