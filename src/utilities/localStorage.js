

const getCartFromLS = () => {
    const storeCartString = localStorage.getItem('cart');

    if(storeCartString){
        const storeCart = JSON.parse(storeCartString);
        return storeCart;
    }
    return [];
}
const saveCartToLS = cart =>{
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringified);
}

const addItemToCartLS = id =>{
    const cart = getCartFromLS();
    const newCart = [...cart,id];

    //save new cart to the local storage
    saveCartToLS(newCart);

}

const removeFromLS = id =>{
    const storeCart = getCartFromLS();
    const remainingCart = storeCart.filter(storeId => storeId !== id);
    saveCartToLS(remainingCart);
}

export {getCartFromLS, addItemToCartLS, removeFromLS}