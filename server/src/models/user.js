import mongoose from "mongoose";
import validator from "validator";

const schema = new mongoose.Schema(
    {
        name: {
            type: String,
            require: [true, "please enter name"]
        },
        email: {
            type: String,
            unique: [true, "email already exist"],
            require: [true, "please enter ID"],
            validate: validator.default.isEmail,
        },
        photo: {
            type: String,
            require: [true, "please enter photo"]
        },
        role: {
            type: String,
            enum: ["admin", "user"],
            default: "user",
        },
        gender: {
            type: String,
            enum: ["male", "female"],
            require: [true, "please enter your gender"]
        },
        dob: {
            type: Date,
            require: [true, "please enter date of birth"]
        },

    },
    {
        timestamps: true
    }
);

schema.virtual("age").get(function () {
    const today = new Date();
    const dob = this.dob;

    let age = today.getFullYear() - dob.getFullYear();

    if (today.getMonth() < dob.getMonth() || (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())) {

        age--;
    }
    return age;

})


export const User = mongoose.model("User", schema);

