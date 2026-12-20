// create a component called ProductTracker
import { useState, useEffect, useRef} from 'react';
function ProductTracker(){
    const [price, setPrice] = useState(130);
    const [quantity, setQuantity] = useState(1);
    const total = price * quantity;
    const initialPrice = 130;
    useEffect(
        ()=>{
            console.log("price changed", price)
        }, [price]
    )
    return(
        <>
            <h3>Initial price : {initialPrice} DH</h3>
            <h3>Increase price : {price}</h3>
            <button
                onClick={
                    ()=>{
                        setPrice(price + 10)
                    }
                }
            >
                Increase price By 10
            </button>

            <button
                onClick={
                    ()=>{
                        setPrice(Math.max(0, price - 10))
                    }
                } 
            >
                Decrease price By 10
            </button>
            <button
                onClick={
                    ()=>{
                        setQuantity(quantity + 1)
                    }
                }
            >
                Increase Qunatity : {quantity}
            </button>
            <button
                onClick={
                    ()=>{
                        setQuantity(quantity - 1)
                    }
                }
            >
                Decrease Qunatity : {quantity}
            </button>

            <p>Total is : {total}</p>
        </>
    )

}

export default ProductTracker;