import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './bottles.css'
import { addItemToCartLS, getCartFromLS, removeFromLS } from '../../utilities/localStorage';
import Cart from '../Cart/Cart';

const Bottles = ({bottlesPromise}) => {  
    const [cart,setCart] = useState([]);

    const bottles = use(bottlesPromise);

    // useEffect 
    useEffect( () =>{
        const storedCartIds = getCartFromLS();
        // console.log(storedCartIds,bottles);

        const storedCart = [];
        for (const id of storedCartIds){
            console.log(id);
            const cartBottle = bottles.find(bottle => bottle.id === id)
            if(cartBottle){
                storedCart.push(cartBottle);
            }
        }
        setCart(storedCart);

    },[bottles])

    const handleCart = (bottle) =>{
        // console.log('added to cart',bottle);\
        const newCart = [...cart,bottle];
        setCart(newCart);

        // save the bottle id in the local storage
        addItemToCartLS(bottle.id);

    }
    const handleRemoveFromCart = (id) =>{
        console.log('removed cart',id)

        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart);
        removeFromLS(id);
    }

    return (
        <div>
            <h4>Types of Bottles : {bottles.length} </h4>
            <p>Added To Cart: {cart.length} </p>
            <Cart key={bottles.id}
            cart={cart}
            handleRemoveFromCart={handleRemoveFromCart}
            ></Cart>

        <div className='bottles-container'>
            {
                bottles.map(bottle => <Bottle 
                    key={bottle.id}
                    bottle ={bottle}
                    handleCart = {() =>handleCart(bottle) }
                    ></Bottle>)
            }
            
        </div>
           
        </div>
    );
};

export default Bottles;