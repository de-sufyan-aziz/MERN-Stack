import React, { useState } from 'react'
import { VscError } from "react-icons/vsc";

import CartItems from '../components/CartItems'
import { Link } from 'react-router-dom';

const cartItems = [
    {
        productId: "asjdks",
        photo: "https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg",

        name: "Macbook m2",
        price: 400,
        quantity: 12,
        stock: 300,
    }
];
const subTotal = 4000;
const tax = Math.round(subTotal * 0.18);
const shippingCharges = 300;
const discount = 10;
const total = subTotal + tax + shippingCharges - discount;

const Cart = () => {

    const { couponCode, setCouponCode } = useState();
    const { isValid, setIsValid } = useState(false);

    return (
        <div className='cart'>
            <main>
                {cartItems.length > 0 ?
                    cartItems.map((i, idx) => (
                        <CartItems key={idx} cartItems={i} />)) :
                    <h1>Cart is Empty!</h1>
                }
            </main>
            <aside>
                <p>Subtotal: ${subTotal}</p>
                <p>Shipping Charges: ${shippingCharges}</p>
                <p>Tax: ${tax}</p>
                <p>Discount: ${discount ? discount : 0}</p>
                <p>Discount: <em className='red'> - ${discount}</em></p>
                <p><b>Total: ${total}</b></p>

                <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />

                {/* Coupon Button */}
                {
                    couponCode && (isValid ?
                        <span className='green'>
                            ${discount} off using the coupon <code>{couponCode}</code>
                        </span> :
                        <span className='red'>Invalid Coupon <VscError /> </span>
                    )

                }

                {/* Checkout Button */}
                {
                    cartItems.length > 0 ?
                        <Link to={`/shipping/`}>Checkout</Link> :
                        <button onClick={() => alert("No item added in the cart.")}>Checkout</button>
                }


            </aside>
        </div>
    )
}

export default Cart
