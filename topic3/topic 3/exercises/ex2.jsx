// ex2

import { useState } from 'react';
function ShoppinCard(){
    const [cartQuantity, setCartQuantity] = useState(0);
    const [total, setTotal] = useState(0);
    function Increment(){
        setCartQuantity(prev => prev +1 )
        setTotal(prev => prev + 130); 
    }
    function decreases(){
        setCartQuantity(prev => Math.max(0, prev - 1));
        setTotal(prev => Math.max(0, prev - 130)); 
    }
    return(
        <>
            <h1>Shopping Card : </h1>
            <h2>Quantity : {cartQuantity}</h2>
            <h2 style={{color: 'green'}}>Total : {total}</h2>
            <button
                onClick={Increment}
            >
                increase 
            </button>
            <button
                onClick={decreases}
            >
                decrease 
            </button>
        </>
    )
}


export default ShoppinCard;