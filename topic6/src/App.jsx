import { useState } from 'react';
import ProductTracker from "../topic6/exercises/ex2";
import ProductDetails from "../topic6/exercises/ex3";
function App(){
    const [showProduct, setShowProduct] = useState(true);
    return(
        <>
            <button
            onClick={
                ()=>{
                    setShowProduct(prev => !prev)
                }
            }
            >

            </button>
            <ProductTracker />
            <div>
                <button onClick={() => setShowProduct(prev => !prev)}>
                    {showProduct ? "Hide" : "Show"}
                </button>

                {showProduct && <ProductDetails />}
            </div>
        </>
    )
}

export default App;