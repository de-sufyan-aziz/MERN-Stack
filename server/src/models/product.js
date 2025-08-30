import mongoose, { mongo } from "mongoose";
import pkg from 'validator';
const { trim } = pkg;

const schema = mongoose.Schema(
    {
        name: {
            type: String,
            require: [true, "Please enter name."]
        },
        price: {
            type: Number,
            require: [true, "Please enter price."]
        },
        photo: {
            type: String,
            require: [true, "Please enter image."]
        },
        stock: {
            type: Number,
            require: [true, "Please enter stock."]
        },
        category: {
            type: String,
            require: [true, "Please enter product category."],
            trim: true
        },

    },
    {
        timestamps: true
    }
)

export const Product = mongoose.model("Product", schema)