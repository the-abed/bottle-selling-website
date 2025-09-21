import React from 'react';
import './bottle.css';


const Bottle = ({bottle,handleCart}) => {
    // console.log(bottle);
    const {img, name, price, stock} = bottle;
    return (
        <div className='bottle-card'>
            <img src={img} alt="" />
            <h4>{name} </h4>
            <p>Price: ${price} </p>
            <p> In stock: {stock} </p>
            <button onClick={handleCart}>Buy Now</button>
        </div>
    );
};

export default Bottle;