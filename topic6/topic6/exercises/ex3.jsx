// exercise 3 
// create two component App + product details

import { useEffect, useState } from "react";
    

function ProductDetails(){
    const [quantity, setQuantity] = useState(0)
    useEffect(
        ()=>{
            console.log("Product details mounted")
        
        return ()=>{
            console.log("Product details unmouted")
        }
        }, []
    )

    useEffect(
        ()=>{
            console.log("quantity loged", quantity)
        },[quantity]
    )

    return(
        <>
            <button
            onClick={
                ()=>{
                    setQuantity(prev => prev + 1)
                }
            }
            >
                Quantity : {quantity}
            </button>
        </>
    )
}
export default ProductDetails;