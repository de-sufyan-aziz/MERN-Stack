import React from 'react'
import { Link } from 'react-router-dom'
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa'

const CartItems = ({ cartItems }) => {

    const { photo, price, name, quantity, stock, id } = cartItems;
    return (
        <div className='cart-item'>
            <img src={photo} alt="" />
            <article>
                <Link to={`/product/${id}`}>{name}</Link>
                <span>${price}</span>
            </article>

            <div>
                <button><FaPlus /></button>
                <p>{quantity}</p>
                <button><FaMinus /></button>
            </div>

            <button><FaTrash /></button>
        </div>
    )
}

export default CartItems
