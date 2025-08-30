import React from 'react'
import { FaPlus } from 'react-icons/fa'



const server = 'asdjkas';

const ProductCard = ({ productId, price, name, photo, stock, handler }) => {
    return (
        <div className='product-card'>
            <img src={`https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SX679_.jpg`} alt={name} />
            <p>{name}</p>
            <span>${price}</span>

            <div>
                <button onClick={() => handler()}>
                    <FaPlus />
                </button>
            </div>
        </div>
    )
}

export default ProductCard
