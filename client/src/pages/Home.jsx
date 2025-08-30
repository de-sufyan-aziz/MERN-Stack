import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const Home = () => {

    // Add-to-Cart handler
    const addToCart = () => { }

    return (
        <div className='home'>
            <section></section>

            <h1>
                Latest Product
                <Link to='/search' className='findmore' >More</Link>
            </h1>

            <main>
                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />

                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />

                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />

                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />

                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />


                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />
                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />
                <ProductCard productId={'asdkas'} price={328492} name="MacBook" stock={238} photo={`https://m.media-amazon.com/images/I/61bwiPRcv2L._AC_SX679_.jpg`} handler={addToCart} />


            </main>
        </div>
    )
}

export default Home
